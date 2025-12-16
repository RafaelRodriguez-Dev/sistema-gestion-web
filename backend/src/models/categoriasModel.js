import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver las categorias existentes
export const obtenerCategorias = async () => {
    const [rows] = await pool.execute('SELECT * FROM categorias_productos');
    return rows;
};

// Buscar categoria por nombre
export const buscarCategoria = async (busqueda) => {
    const termino = `%${busqueda}%`;
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE nombre LIKE ?',
        [termino]
    );
    return rows;
};

// Crear una nueva categoria
export const crearCategoria = async (nombre) => {
    const [result] = await pool.execute(
        'INSERT INTO categorias_productos (nombre) VALUES (?)',
    [nombre]
    );
    return result.insertId;
};

// Actualizar info de una catgoria
export const actualizarCategoria = async (id, nombre) => {
    const [result] = await pool.execute(
        'UPDATE categorias_productos SET nombre = ? WHERE id = ?',
        [nombre, id]
    );
    return result.affectedRows;
};

//Eliminar una categoria
export const eliminarCategoria = async (id) => {
    const [result] = await pool.execute('DELETE FROM categorias_productos WHERE id = ?',[id]);
    return result.affectedRows;
}