import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver todos los productos que no se han eliminado
export const obtenerProductos = async () => {
    const [rows] = await pool.execute(`SELECT * FROM catalogo_productos WHERE activo = TRUE ORDER BY nombre ASC`);
    return rows;
};

//Ver un producto por ID ( funciona para pagina detalle producto)
export const obtenerProductoPorId = async (id_modelo, conn = pool) => {
    const [rows] = await conn.query(
        `SELECT 
            p.id_modelo AS id, 
            p.id_categoria,
            p.nombre AS nombre, 
            c.nombre AS categoria, 
            p.tipo,
            p.consumo_tela,
            p.costo_mano_obra,
            p.descripcion AS descripcion,
            p.fecha_creacion AS fecha_creacion,
            COALESCE(MAX(i.precio_venta), 0) AS precio_venta_unidad
        FROM catalogo_productos p
        LEFT JOIN categorias_productos c ON p.id_categoria = c.id_categoria
        LEFT JOIN inventario_productos i ON p.id_modelo = i.id_modelo
        WHERE p.id_modelo = ? AND p.activo = TRUE`, [id_modelo]
    );
    return rows;
};

// Buscar producto por nombre
export const buscarProducto = async (busqueda, conn = pool) => {
    const termino = `%${busqueda}%`;
    const [rows] = await conn.query(`SELECT * FROM catalogo_productos WHERE nombre LIKE ? AND activo = TRUE`,
        [termino]
    );
    return rows;
};

// Crear nuevo producto
export const crearProducto = async (producto, conn = pool) => {
    const { id_categoria, codigo, nombre, tipo, unidad_medida, consumo_tela, costo_mano_obra, descripcion, fabricable, requiere_medidas} = producto;
    
    const [result] = await conn.query(
        `INSERT INTO catalogo_productos (id_categoria, codigo, nombre, tipo, unidad_medida, consumo_tela, costo_mano_obra, descripcion, fabricable, requiere_medidas) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id_categoria, codigo, nombre, tipo, unidad_medida, consumo_tela, costo_mano_obra, descripcion, fabricable, requiere_medidas] 
    );
    return result.insertId;
};

// Actualizar producto
export const actualizarProducto = async (id_producto, campos, conn = pool) => {
    // 1. Extraemos TODO lo que NO sea una columna real de la tabla catalogo_productos
    const { 
        precio_venta, 
        id,           // Es un alias (id_modelo)
        categoria,    // Es un alias (nombre de categoría)
        fecha_creacion, // Es automática
        precio_venta_unidad, // Es cálculo de MAX()
        ...datosCatalogo 
    } = campos;

    // 2. Ahora datosCatalogo SOLO tiene columnas reales (nombre, id_categoria, etc.)
    const columnas = Object.keys(datosCatalogo);
    const valores = Object.values(datosCatalogo);

    if (columnas.length === 0) return 0; // Evita errores si no hay nada que actualizar

    const setClause = columnas.map(col => `${col} = ?`).join(', ');

    const [result] = await conn.query(
        `UPDATE catalogo_productos SET ${setClause} WHERE id_modelo = ?`,
        [...valores, id_producto]
    );

    // 3. Actualizar el precio si viene
    if (precio_venta) {
        await conn.query(
            `UPDATE inventario_productos SET precio_venta = ? WHERE id_modelo = ?`,
            [precio_venta, id_producto]
        );
    }
    return result.affectedRows;
};

//Eliminar/Desactivar un producto
export const eliminarProducto = async (id_producto, conn = pool) => {
    const query = `
        UPDATE catalogo_productos 
        SET activo = FALSE, 
            codigo = CONCAT(codigo, '-ELIMINADO-', UNIX_TIMESTAMP()) 
        WHERE id_modelo = ?`;

    const [result] = await conn.query(query, [id_producto]);
    return result.affectedRows;
};

//Consulta para pagina Catalogo productos
export const obtenerProductosParaCatalogo = async (conn = pool) => {
    const query = `
        SELECT 
            p.id_modelo AS id, 
            p.nombre AS nombre_producto, 
            c.nombre AS categoria, 
            p.tipo AS tipo,
            p.consumo_tela AS tela_gastada_unidad,
            p.descripcion AS descripcion, 
            p.costo_mano_obra AS costo_fabricacion_unidad,
            COALESCE(MAX(i.precio_venta), 0) AS precio_venta_unidad,
            COALESCE(SUM(i.precio_venta * i.stock_actual), 0) AS valor_inventario
        FROM catalogo_productos p
        LEFT JOIN categorias_productos c ON p.id_categoria = c.id_categoria        
        LEFT JOIN inventario_productos i ON p.id_modelo = i.id_modelo
        WHERE p.activo = TRUE 
        GROUP BY p.id_modelo
        ORDER BY p.nombre ASC
    `;
    const [rows] = await conn.query(query);
    return rows;
};

//Obtener variantes por modelo (color, tela y cantidad disponible)
export const obtenerVariantesPorModelo = async (id_modelo, conn = pool) => {
    const query = `
        SELECT
            i.color,
            ct.nombre AS tela,
            i.stock_actual,
            i.precio_venta
        FROM inventario_productos i
        LEFT JOIN catalogo_telas ct ON i.id_tela = ct.id_tela_referencia
        WHERE i.id_modelo=? AND i.activo = TRUE
    `;
    try {
        const [rows] = await pool.execute(query, [id_modelo]);
        return rows;
    } catch (error) {
        // Esto imprimirá el error real en la terminal de VS Code
        console.error("ERROR SQL EN VARIANTES:", error.message);
        throw error;
    }
}