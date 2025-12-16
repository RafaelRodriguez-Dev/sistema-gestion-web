import { pool } from '../config/db.js';

//Registro en ventas directas
export const crearVentaDirecta = async (datosVenta, conn = pool) => {
    const { id_cliente, fecha_venta, metodo_pago, observaciones, vendedor } = datosVenta;
    const [result] = await conn.query (
        `INSERT INTO ventas_directas (id_cliente, fecha_venta, metodo_pago, observaciones, vendedor) VALUES (?, ?, ?, ?, ?)`,
        [id_cliente, fecha_venta, metodo_pago, observaciones || null, vendedor]
    );
    return result.insertId;
};

//Actualizar total de una venta con subtotal de un nuevo detalle
export const actualizarTotalVenta = async (id_venta, totalCalculado, conn = pool) => {
    //Se usa UPDATE  para sumar el subtotal al total existente
    const query = `UPDATE ventas_directas SET total = total + ? WHERE id_venta = ?`;
    await conn.query(query, [totalCalculado, id_venta]);
};


//REGISTRO EN TABLA DETALLE_VENTA_DIRECTA

//agregar producto vendido al detalle de una venta
export const crearDetalleVenta = async (datosDetalle, conn = pool) => {
    const { id_venta, id_producto, cantidad, precio_unitario, subtotal } = datosDetalle;
    const [result] = await conn.query(
    `INSERT INTO detalle_venta_directa (id_venta, id_producto, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)`,
    [id_venta, id_producto, cantidad, precio_unitario, subtotal]
    );
    return result.insertId;
};
