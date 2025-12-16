// models/varianteProductoModel.js

import { pool } from '../config/db.js';

// --- Funciones de Lectura (Catálogo de Inventario/Ventas) ---

// Ver todo el stock de productos con detalles completos
export const obtenerVariante = async () => {
    const [rows] = await pool.execute(`
        SELECT ip.*, cp.nombre as nombre_producto, cp.tipo, cp.consumo_tela, cp.costo_mano_obra, t.nombre as nombre_tela, t.color as color_tela
        FROM inventario_productos ip
        JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
        LEFT JOIN telas t ON ip.id_tela = t.id_tela
        WHERE ip.activo = TRUE ORDER BY cp.nombre ASC, ip.color ASC
    `);
    return rows;
};

// Obtener una variante por ID (Usado internamente por el inventarioController)
export const obtenerVariantePorId = async (id_variante, conn = pool) => {
    const [rows] = await conn.query(`
        SELECT ip.*, cp.fabricable, cp.nombre AS nombre_producto, cp.consumo_tela AS cantidad_tela_usada, cp.costo_mano_obra
        FROM inventario_productos ip
        JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
        WHERE ip.id_variante = ? AND ip.activo = TRUE
    `, [id_variante]);
    // Devolvemos el primer objeto si existe, si no, null.
    return rows.length > 0 ? rows [0] : null; 
};

// Crear nueva variante de producto (combina modelo, tela y color)
export const crearVariante = async (datos, conn = pool) => {    
    const [result] = await conn.query(
        'INSERT INTO inventario_productos (id_modelo, id_tela, color, precio_venta, stock_minimo, activo) VALUES (?, ?, ?, ?, ?, ?)',
        [
            datos.id_modelo,
            datos.id_tela,
            datos.color,
            datos.precio_venta,
            datos.stock_minimo || 0,
            datos.activo === false ? 0 : 1 
        ] 
    );
    return result.insertId;
};

//Actualizar o modificar variante de producto 
export const actualizarVariante = async (id_variante, campos, conn = pool) => {
    const columnas = Object.keys(campos);
    const valores = Object.values(campos);

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    
    // Aseguramos que 'activo' se maneje como 0 o 1 si se pasa en los campos
    if (Object.prototype.hasOwnProperty.call(campos, 'activo')) {
        const activoIndex = columnas.indexOf('activo');
        valores[activoIndex] = campos.activo ? 1 : 0;
    }

    const [result] = await conn.query(
        `UPDATE inventario_productos SET ${setClause} WHERE id_variante = ?`,
        [...valores, id_variante]
    );
    return result.affectedRows;
};

// Eliminar/Desactivar una variante
export const eliminarVariante = async (id_variante, conn = pool) => {
    const [result] = await conn.query('UPDATE inventario_productos SET activo = FALSE WHERE id_variante = ?', [id_variante]);
    return result.affectedRows;
};
// --- Funciones Transaccionales (Usadas por inventarioController) ---

// Aumentar stock (usado en producción/fabricación)
export const aumentarStock = async (id_variante, cantidad, conn = pool) => {
    const query = 'UPDATE inventario_productos SET stock_actual = stock_actual + ? WHERE id_variante = ?';
    await conn.query(query, [cantidad, id_variante]);
};

// Validar y restar stock para la venta
export const restarStock = async (id_variante, cantidad_vendida, conn = pool) => {
    const [rows] = await conn.query('SELECT stock_actual, precio_venta FROM inventario_productos WHERE id_variante = ? AND activo = TRUE', [id_variante]);
    if (rows.length === 0) throw new Error('Producto no encontrado.');

    const variante = rows;
    if (variante.stock_actual < cantidad_vendida) {
        throw new Error(`Stock de producto insuficiente para la venta. Stock actual: ${variante.stock_actual}.`);
    }
    
    const updateQuery = 'UPDATE inventario_productos SET stock_actual = stock_actual - ? WHERE id_variante = ?';
    await conn.query(updateQuery, [cantidad_vendida, id_variante]);
};


