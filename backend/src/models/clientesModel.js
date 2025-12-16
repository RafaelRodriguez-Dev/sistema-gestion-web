import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver todos los clientes activos
export const obtenerClientes = async () => {
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE activo = TRUE');
    return rows;
};

//Ver un cliente por ID
export const obtenerClientePorId = async (id_cliente) => {
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE id_cliente = ?',[id_cliente]);
    return rows[0];
};

// Buscar clientes por nombre o email
export const buscarCliente = async (busqueda) => {
    const termino = `%${busqueda}%`;
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE (nombre LIKE ? OR email LIKE ?) AND activo = TRUE',
        [termino, termino]
    );
    return rows;
};

// Crear nuevo cliente
export const crearCliente = async (cliente) => {
    const { nombre, apellido, telefono, email, direccion} = cliente;
    
    const [result] = await pool.execute(
        'INSERT INTO clientes (nombre, apellido, telefono, email, direccion) VALUES (?, ?, ?, ?, ?)',
        [nombre, apellido, telefono, email, direccion] 
    );
    return result.insertId;
};

// Actualizar cliente
export const actualizarCliente = async (id_cliente, campos) => {
    const columnas = Object.keys(campos);
    const valores = Object.values(campos);

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    const [result] = await pool.execute(
        `UPDATE clientes SET ${setClause} WHERE id_cliente = ?`,
        [...valores, id_cliente]
    );
    return result.affectedRows;
};

//Eliminar un cliente (no borrarlo sino cambiar estado a inactivo)
export const eliminarCliente = async (id_cliente) => {
    const [result] = await pool.execute('UPDATE clientes SET activo = FALSE WHERE id_cliente = ?',
        [id_cliente]
    );
    return result.affectedRows;
};