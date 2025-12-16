import { pool } from '../config/db.js'

// Crear registro en tabla movimientos_inventario es una funcion interna
export const crearRegistro = async (datosMovimiento, conn = pool) => {
    const {
        id_producto,
        id_tela,
        tipo_movimiento,
        cantidad,
        unidad,
        referencia,
        usuario,
        id_orden_produccion,
        id_pedido,
        id_venta
    } = datosMovimiento;

    const query = ` INSERT INTO movimientos_inventario
                    (id_producto,id_tela, tipo_movimiento, cantidad, unidad,referencia, usuario, id_orden_produccion, id_pedido, id_venta)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
        id_producto || null,
        id_tela || null,
        tipo_movimiento,
        cantidad,
        unidad,
        referencia,
        usuario || 'sistema',
        id_orden_produccion || null,
        id_pedido || null,
        id_venta || null
    ];
    
    await conn.query(query, values);
    // Esta funcion solo registra no devuelve informacion
};

//Obtener los ultimos movimientos
export const obtenerUltimosMovimientos = async (limite = 20) => {
    const [rows] = await pool.execute(
    `SELECT * FROM movimientos_inventario ORDER BY fecha_movimiento DES LIMIT ?`, [limite]
    );
    return rows;    
};

//Obtener movimientos por tipo
export const obtenerMovimientosPorTipo = async (tipo_movimiento) => {
    const [rows] = await pool.execute(
        `SELECT * FROM movimientos_inventario WHERE tipo_movimiento = ? ORDER BY fecha_movimiento DESC`, [tipo_movimiento]
    );
    return rows;
};

// Obtener movimientos por producto
export const obtenerMovimientosPorProducto = async (id_producto) => {
    const [rows] = await pool.execute(
        `SELECT * FROM movimientos_inventario WHERE id_producto = ? ORDER BY fecha_moviiento DESC`, [id_producto]
    );
    return rows;
};