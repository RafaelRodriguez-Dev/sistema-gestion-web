// models/varianteProductoModel.js

import { pool } from '../config/db.js';

// --- Funciones de Lectura (Catálogo de Inventario/Ventas) ---

// Ver todo el stock de productos con detalles completos
export const obtenerVariante = async () => {
    const [rows] = await pool.execute(`
        SELECT 
            ip.id_variante, 
            ip.id_modelo,
            cp.nombre AS nombre_producto, 
            c.nombre AS nombre_categoria,
            ct.nombre AS tipo_tela,
            ip.color, 
            ip.stock_actual, 
            ip.precio_venta,
            (ip.stock_actual * ip.precio_venta) AS valor_total
        FROM inventario_productos ip
        JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
        LEFT JOIN catalogo_telas ct ON ip.id_tela = ct.id_tela_referencia
        LEFT JOIN categorias_productos c ON cp.id_categoria = c.id_categoria
        WHERE ip.activo = TRUE 
        ORDER BY cp.nombre ASC, ip.color ASC
    `);
    return rows;
};

// Obtener una variante por ID (Usado internamente por el inventarioController)
export const obtenerVariantePorId = async (id_variante, conn = pool) => {
    const [rows] = await conn.query(`
        SELECT 
            ip.*, 
            cp.fabricable, 
            cp.nombre AS nombre_producto, 
            cp.consumo_tela AS cantidad_tela_usada, 
            cp.costo_mano_obra
        FROM 
            inventario_productos ip
            JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
        WHERE 
            ip.id_variante = ? AND ip.activo = TRUE
    `, [id_variante]);
    // Devolvemos el primer objeto si existe, si no, null.
    return rows.length > 0 ? rows [0] : null; 
};

// Obtener TODAS las variantes que pertenecen a un Producto específico
export const obtenerVariantesPorProducto = async (id_modelo) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                ip.id_variante,
                ip.id_modelo,
                ip.color, 
                ip.stock_actual,      -- Mapeado para el frontend
                ip.precio_venta,
                ct.nombre AS tela     -- Traemos el nombre de la tela para tus tarjetas
            FROM inventario_productos ip
            JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
            LEFT JOIN catalogo_telas ct ON ip.id_tela = ct.id_tela_referencia
            WHERE ip.id_modelo = ? AND ip.activo = TRUE
            ORDER BY ip.color ASC
        `, [id_modelo]);
        
        return rows; // Retorna el ARRAY completo de variantes de ese producto
    } catch (error) {
        console.error("Error en SQL obtenerVariantesPorProducto:", error.message);
        throw error;
    }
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

// Actualizar o modificar variante de producto 
export const actualizarVariante = async (id_variante, campos, conn = pool) => {
    
    // 1. DEFINIMOS SOLO LAS COLUMNAS UTILES PARA MODIFICAR EL VALOR DE LA TABLA
    const columnasPermitidas = ['stock_actual', 'precio_venta', 'activo']; 

    // 2. FILTRAMOS EL OBJETO 'campos'
    const datosLimpios = {};
    columnasPermitidas.forEach(col => {
        // Mapeo especial si el frontend envía 'valor_unidad' pero en BD es 'precio_venta'
        if (col === 'precio_venta' && campos.valor_unidad !== undefined) {
            datosLimpios.precio_venta = campos.valor_unidad;
        } else if (campos[col] !== undefined) {
            datosLimpios[col] = campos[col];
        }
    });

    const columnas = Object.keys(datosLimpios);
    const valores = Object.values(datosLimpios);

    if (columnas.length === 0) return 0; // Nada que actualizar

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    
    // Manejo de booleano para 'activo'
    if (Object.prototype.hasOwnProperty.call(datosLimpios, 'activo')) {
        const activoIndex = columnas.indexOf('activo');
        valores[activoIndex] = datosLimpios.activo ? 1 : 0;
    }

    // 3. SE EJECUTA LA CONSULTA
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


