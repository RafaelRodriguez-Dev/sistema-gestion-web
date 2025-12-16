import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver todas las telas
export const obtenerTelas = async () => {
    const [rows] = await pool.execute(`SELECT * FROM telas ORDER BY nombre ASC`);
    return rows;
};

//Ver tela por ID
export const obtenerTelaPorId = async (id_tela) => {
    const [rows] = await pool.execute(`SELECT * FROM telas WHERE id_tela = ?`,[id_tela]);
    return rows[0] || null;
};

// Buscar tela por nombre
export const buscarTela = async (busqueda) => {
    const termino = `%${busqueda}%`;
    const [rows] = await pool.execute('SELECT * FROM telas WHERE nombre LIKE ? OR color LIKE ?',
        [termino, termino]
    );
    return rows;
};

// Crear nueva tela
export const crearTela = async (datos) => {    
    const [result] = await pool.execute(
        'INSERT INTO telas (codigo, nombre, color, precio_metro,stock_metros, proveedor,observaciones,activo) VALUES (?, ?, ?, ?, ?, ?, ?,?)',
        [
            datos.codigo, 
            datos.nombre, 
            datos.color,
            datos.precio_metro,
            datos.stock_metros,
            datos.proveedor || null,
            datos.observaciones || null,
            datos.activo === false ? 0 : 1 
        ] 
    );
    return result.insertId;
};

// Modificar Tela
export const actualizarTela = async (id_tela, datos) => {
    const columnas = Object.keys(datos);
    const valores = Object.values(datos);

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    const [result] = await pool.execute(
        `UPDATE telas SET ${setClause} WHERE id_tela = ?`,
        [...valores, id_tela]
    );
    return result.affectedRows;
};

//Eliminar/Desactivar tela
export const eliminarTela = async (id_tela) => {
    const [result] = await pool.execute('UPDATE telas SET activo = FALSE WHERE id_tela = ?',[id_tela]);
    return result.affectedRows;
};

//OPERACIONES TRANSACCIONALES PARA CONTROL DE INVENTARIO TELAS

// Agregar Stock
export const agregarStock = async (id_tela, metros, conn = pool) => {
    const query = 'UPDATE telas SET stock_metros = stock_metros + ? WHERE id_tela = ?';
    const [result] = await conn.query(query, [metros, id_tela]);
    if (result.affectedRows === 0) {
        throw new Error('No se pudo encontrar o actualizar la tela con ese ID.');
    }
};

// restar Stock
export const restarStock = async (id_tela, metros_usados, conn = pool) => {
    const [rows] = await conn.query('SELECT stock_metros, nombre, color FROM telas WHERE id_tela = ?', [id_tela]);
    if (rows.length === 0) throw new Error('Tela no encontrada.');

    const tela = rows;
    if (tela.stock_metros < metros_usados) {
        throw new Error(`Stock insuficiente de ${tela.nombre} (${tela.color}). Stock actual: ${tela.stock_metros} mts.`);
    }

    const updateQuery = 'UPDATE telas SET stock_metros = stock_metros - ? WHERE id_tela = ?';
    await conn.query(updateQuery, [metros_usados, id_tela]);
};