import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver todos los productos que no se han eliminado
export const obtenerProductos = async () => {
    const [rows] = await pool.execute(`SELECT * FROM catalogo_productos WHERE activo = TRUE ORDER BY nombre ASC`);
    return rows;
};

//Ver un producto por ID
export const obtenerProductoPorId = async (id_modelo, conn = pool) => {
    const [rows] = await conn.query(`SELECT * FROM catalogo_productos WHERE id_modelo = ? AND activo = TRUE`,[id_modelo]);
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
    const columnas = Object.keys(campos);
    const valores = Object.values(campos);

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    const [result] = await conn.query(
        `UPDATE catalogo_productos SET ${setClause} WHERE id_modelo = ?`,
        [...valores, id_producto]
    );
    return result.affectedRows;
};

//Eliminar/Desactivar un producto
export const eliminarProducto = async (id_producto, conn = pool) => {
    const [result] = await conn.query(`UPDATE catalogo_productos SET activo = FALSE WHERE id_modelo = ?`,[id_producto]);
    return result.affectedRows;
};


