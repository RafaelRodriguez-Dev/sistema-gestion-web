import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver todos los proveedores activos
export const obtenerProveedores = async () => {
    const [rows] = await pool.execute('SELECT * FROM proveedores WHERE activo = TRUE');
    return rows;
};

//Ver un proveedor por ID
export const obtenerProveedorPorId = async (id_proveedor) => {
    const [rows] = await pool.execute('SELECT * FROM proveedores WHERE id_proveedor = ?',[id_proveedor]);
    return rows[0];
};

// Buscar provedores por nombre o email
export const buscarProveedor = async (busqueda) => {
    const termino = `%${busqueda}%`;
    const [rows] = await pool.execute('SELECT * FROM proveedores WHERE (nombre LIKE ? OR email LIKE ?) AND activo = TRUE',
        [termino, termino]
    );
    return rows;
};

// Crear nuevo proveedor
export const crearProveedor = async (proveedor) => {
    const { nombre, contacto, telefono, email, direccion} = proveedor;
    
    const [result] = await pool.execute(
        'INSERT INTO proveedores (nombre, contacto, telefono, email, direccion) VALUES (?, ?, ?, ?, ?)',
        [nombre, contacto, telefono, email, direccion] 
    );
    return result.insertId;
};

// Actualizar proveedor
export const actualizarProveedor = async (id_proveedor, campos) => {
    const columnas = Object.keys(campos);
    const valores = Object.values(campos);

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    const [result] = await pool.execute(
        `UPDATE proveedores SET ${setClause} WHERE id_proveedor = ?`,
        [...valores, id_proveedor]
    );
    return result.affectedRows;
};

//Eliminar un proveedor (no borrarlo sino cambiar estado a inactivo)
export const eliminarProveedor = async (id_proveedor) => {
    const [result] = await pool.execute('UPDATE proveedores SET activo = FALSE WHERE id_proveedor = ?',
        [id_proveedor]
    );
    return result.affectedRows;
};