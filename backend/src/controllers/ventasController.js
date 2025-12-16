import { pool } from '../config/db.js';

//Importamos modelo de ventas
import { crearVentaDirecta, actualizarTotalVenta, crearDetalleVenta } from '../models/ventasModel.js';

//Importamos funciones del modulo de inventario necesarias
import { restarStock as restarStockProd } from '../models/inventarioProductosModel.js';
import { crearRegistro } from '../models/movimientosModel.js';
import { obtenerVariantePorId } from '../models/inventarioProductosModel.js';

//Registrar venta completa incluyendo detalles y actualizacion de inventario
export const registrarVentaCompleta = async (req, res) => {
    const { id_cliente, fecha_venta, metodo_pago, vendedor, observaciones, detalles } = req.body;
    let connection;

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();

        //Crear registro de venta Principal
        const id_venta = await crearVentaDirecta ({ id_cliente, fecha_venta, metodo_pago, vendedor, observaciones }, connection);

        let totalVenta = 0;

        //Procesar los detalles de la venta
        for (const detalle of detalles) {
            const { id_variante, cantidad } = detalle;

            //Validar precio y stock
            const variante = await obtenerVariantePorId (id_variante, connection);
            if (!variante) throw new Error(`Producto/Variante ${id_variante} no encontrada.`);
            
            const nombreProducto = variante.nombre_producto;
            const colorProducto = variante.color; 
            if (variante.stock_actual < cantidad) throw new Error(`Stock insuficiente para ${nombreProducto} color ${colorProducto}. Stock actual: ${variante.stock_actual}.`);

            const precioUnitario = variante.precio_venta;
            const subtotal = precioUnitario * cantidad;
            totalVenta += subtotal; //Se suma al total general

            //Registro en BD
            await crearDetalleVenta ({ id_venta, id_producto: id_variante, cantidad, precio_unitario: precioUnitario, subtotal }, connection);
            
            //Restar stock del inventario
            await restarStockProd (id_variante, cantidad, connection);
            
            //Se registra movimiento de inventario
            await crearRegistro ({
                id_producto: id_variante,
                tipo_movimiento: 'salida_por_venta',
                cantidad: cantidad * -1, //Negativo por salida
                unidad: 'unidades',
                referencia: `VTA-${id_venta}`,
                usuario: vendedor,
                id_venta: id_venta
            }, connection);
        }

        //Actualizar el total y subtotal final de la venta
        await actualizarTotalVenta(id_venta, totalVenta, connection);
    
        await connection.commit();
        connection.release();

        res.status(200).json({message: ' Venta registrada exitosamente.', id_venta});

    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        res.status(400).json({ error: error.message });
    }
};