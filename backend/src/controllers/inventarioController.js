// controllers/inventarioController.js (CORREGIDO PARA TRANSACCIONES)

import { pool } from '../config/db.js'; 
import { agregarStock as agregarStockTela, restarStock as restarStockTela, obtenerTelaPorId } from '../models/telasModel.js';
import { aumentarStock as aumentarStockProd, restarStock as restarStockProd, obtenerVariantePorId } from '../models/inventarioProductosModel.js';
import { crearRegistro } from '../models/movimientosModel.js';
import { crearVariante as crearVarianteModel, actualizarVariante as actualizarVarianteModel,
         eliminarVariante as eliminarVarianteModel, obtenerVariante as listarVariantes,
         obtenerVariantePorId as verVariantePorId, obtenerVariantesPorProducto } from '../models/inventarioProductosModel.js';

// --- CRUD DE VARIANTES DE PRODUCTOS ---

// Crear una nueva variante de producto
export const registrarVariante = async (req, res) => {
    try {
        const datosVariante = req.body;

        // Validacion de tela y color disponible
        const tela = await obtenerTelaPorId(datosVariante.id_tela);
        if (!tela) {
            return res.status(404).json({ message: 'La tela especificada no existe.' });
        }
        if (tela.color !== datosVariante.color) {
            return res.status(400).json({ message: `El color de la variante del producto (${datosVariante.color}) no coincide con el color de la tela seleccionada (${tela.color}).` });
        }

        const id_variante = await crearVarianteModel(datosVariante);
        res.status(201).json({ message: 'Variante de producto registrada exitosamente.', id_variante });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Ver todas las variantes activas
export const listarTodasLasVariantes = async (req, res) => {
    try {
        const variantes = await listarVariantes();
        res.status(200).json(variantes);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Ver una variante específica por su ID
export const verVariante = async (req, res) => {
    try {
        const { id } = req.params;
        const variante = await verVariantePorId(id);
        if (!variante) {
            return res.status(404).json({ message: 'Variante no encontrada.' });
        }
        res.status(200).json(variante);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Ver únicamente las variantes que pertenecen a un producto específico 
export const listarVariantesPorProducto = async (req, res) => {
    try {
        const { id } = req.params; // Captura el ID del producto enviado por el frontend

        const variantes = await obtenerVariantesPorProducto(id);

        res.status(200).json(variantes);
    } catch (error) {
        console.error("Error en listarVariantesPorProducto:", error);
        res.status(500).json({ error: "Error interno del servidor", detalle: error.message });
    }
};


// Actualizar o modificar una variante existente
export const modificarVariante = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await actualizarVarianteModel(id, req.body);
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Variante no encontrada.' });
        }
        res.status(200).json({ message: 'Variante actualizada exitosamente.' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Eliminar (desactivar) una variante
export const borrarVariante = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await eliminarVarianteModel(id);
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Variante no encontrada.' });
        }
        res.status(200).json({ message: 'Variante desactivada exitosamente.' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

//--- OPERACIONES TRANSACCIONALES---
// --- A. Entrada de Tela ---
export const registrarEntradaTela = async (req, res) => {
    console.log("EJECUTANDO REGISTRAR ENTRADA TELA", req.body);
    const { id_tela, metros_comprados, referencia } = req.body;
    let connection; // Variable para guardar la conexión individual

    try {
        connection = await pool.getConnection(); // 1. Adquirir conexión
        await connection.beginTransaction(); // 2. Iniciar transacción

        // Pasamos la 'connection' a los modelos, que la usarán en lugar del pool por defecto
        await agregarStockTela(id_tela, metros_comprados, connection); 
        await crearRegistro({
            id_tela: id_tela, tipo_movimiento: 'entrada_por_compra', cantidad: metros_comprados,
            unidad: 'metros', referencia: referencia || 'OC-SN', usuario: 'sistema'
        }, connection);

        await connection.commit(); // 3. Confirmar transacción
        connection.release(); // 4. Liberar conexión

        res.status(200).json({ message: 'Entrada de tela registrada exitosamente.' });
    } catch (error) {
        if (connection) {
            await connection.rollback(); // 5. Revertir si hay error
            connection.release(); // 6. Liberar conexión
        }
        res.status(400).json({ error: error.message });
    }
};

// --- B. Producción de Toldillo (Repite la misma estructura) ---
export const registrarProduccionProducto = async (req, res) => {
    const { id_variante, referencia_orden_prod } = req.body;
    const cantidad_producida = Number(req.body.cantidad_producida);
    const usuario = 'produccion';
    let connection;

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();
        
        //1. Se obtienen datos completos de la variante del producto (incluye consumo y si es fabriable)
        const varianteDataRow = await obtenerVariantePorId(id_variante, connection);
        const varianteData = varianteDataRow;

        if (!varianteData) throw new Error ('Producto a fabricar no encontrado.');
        
        console.log("Valor de fabricable:", varianteData.fabricable, "Tipo de dato:", typeof varianteData.fabricable);
        // Si es fabricable se usa la info de fabricable, id_tela y consumo_tela de la BD
        const tela_gastada = varianteData.cantidad_tela_usada * cantidad_producida;
        
        console.log("Cantidad producida:", cantidad_producida, "Tipo:", typeof cantidad_producida);
        console.log("Tela gastada:", tela_gastada, "Tipo:", typeof tela_gastada);
    

        // Se descuenta la tela usada por confeccion
        if (varianteData.fabricable == 1) { 
            await restarStockTela(varianteData.id_tela, tela_gastada, connection);
            await crearRegistro({
                id_tela: varianteData.id_tela, tipo_movimiento: 'salida_de_produccion', cantidad: tela_gastada,
                unidad: 'metros', referencia: referencia_orden_prod, usuario: usuario
            }, connection);
        }
        
        //Se aumenta stock de producto fabricado
        await aumentarStockProd(id_variante, cantidad_producida, connection);
        await crearRegistro({
            id_producto: id_variante, tipo_movimiento: 'entrada_por_fabricacion', cantidad: cantidad_producida,
            unidad: 'unidades', referencia: referencia_orden_prod, usuario: usuario
        }, connection);

        await connection.commit();
        connection.release();
        res.status(200).json({ message: 'Producción de producto registrada exitosamente.' });
    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        res.status(400).json({ error: error.message });
    }
};

// --- C. Venta (Repite la misma estructura) ---
export const registrarVentaProducto = async (req, res) => {
    const { id_variante, cantidad_vendida, id_venta_directa } = req.body;
    const usuario = 'vendedor';
    let connection;

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();

        await restarStockProd(id_variante, cantidad_vendida, connection);
        
        await crearRegistro({
            id_producto: id_variante, tipo_movimiento: 'salida_por_venta', cantidad: cantidad_vendida,
            unidad: 'unidades', referencia: `VTA-${id_venta_directa || 'SN'}`, usuario: usuario,
            id_venta: id_venta_directa
        }, connection);

        await connection.commit();
        connection.release();
        res.status(200).json({ message: 'Venta de producto registrada exitosamente.' });
    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        res.status(400).json({ error: error.message });
    }
};
