import { pool } from '../config/db.js'; // Importar info de la base de datos

// Ver todo el catalogo de telas
export const obtenerTelas = async () => {
    const [rows] = await pool.execute(`SELECT 
    id_tela_referencia, 
    codigo,
    nombre, 
    descripcion, 
    precio_metro, 
    fecha_creacion
    FROM catalogo_telas 
    WHERE activo = TRUE
    `);
    return rows;
};

//Ver tela por ID
export const obtenerTelaPorId = async (id_tela_referencia) => {
    const [rows] = await pool.execute(`SELECT * FROM catalogo_telas WHERE id_tela_referencia = ?`,[id_tela_referencia]);
    return rows[0] || null;
};

// Buscar tela por nombre
export const buscarTela = async (busqueda) => {
    const termino = `%${busqueda}%`;
    const [rows] = await pool.execute('SELECT * FROM inventario_telas WHERE nombre LIKE ? OR color LIKE ?',
        [termino, termino]
    );
    return rows;
};

// Crear nueva tela
export const crearTela = async (datos) => {    
    const [result] = await pool.execute(
        'INSERT INTO catalogo_telas (nombre, descripcion, precio_metro, codigo, proveedor) VALUES (?, ?, ?, ?, ?)',
        [ 
            datos.nombre, 
            datos.descripcion || null,
            datos.precio_metro,
            datos.codigo,
            datos.proveedor || null
        ] 
    );
    return result.insertId;
};

// Modificar Tela
export const actualizarTela = async (id_tela, datos) => {
    // 1. Filtramos para dejar solo columnas reales de la tabla 'telas'
    const { 
        id,
        id_tela_referencia: _, // Ignoramos el ID dentro del body
        fecha_creacion,
        valor_total, // Ignoramos el campo calculado
        ...datosLimpios 
    } = datos;

    const columnas = Object.keys(datosLimpios);
    const valores = Object.values(datosLimpios);

    if (columnas.length === 0) return 0;

    const setClause = columnas.map(col => `${col} = ?`).join(', ');
    
    // 2. Ejecutamos con el id_tela que viene de los params
    const [result] = await pool.execute(
        `UPDATE catalogo_telas SET ${setClause} WHERE id_tela_referencia = ?`,
        [...valores, id_tela]
    );
    return result.affectedRows;
};

//Eliminar/Desactivar tela
export const eliminarTela = async (id_tela) => {
    const [result] = await pool.execute('UPDATE catalogo_telas SET activo = FALSE WHERE id_tela_referencia = ?',[id_tela]);
    return result.affectedRows;
};

//OPERACIONES TRANSACCIONALES PARA CONTROL DE INVENTARIO TELAS

// Agregar Stock
export const agregarStock = async (id_tela, metros, conn = pool) => {
    const query = 'UPDATE catalogo_telas SET stock_metros = stock_metros + ? WHERE id_tela_referencia = ?';
    const [result] = await conn.query(query, [metros, id_tela]);
    if (result.affectedRows === 0) {
        throw new Error('No se pudo encontrar o actualizar la tela con ese ID.');
    }
};

// restar Stock
export const restarStock = async (id_tela, metros_usados, conn = pool) => {
    const [rows] = await conn.query('SELECT stock_metros, nombre, color FROM catalogo_telas WHERE id_tela_referencia = ?', [id_tela]);
    if (rows.length === 0) throw new Error('Tela no encontrada.');

    const tela = rows;
    if (tela.stock_metros < metros_usados) {
        throw new Error(`Stock insuficiente de ${tela.nombre} (${tela.color}). Stock actual: ${tela.stock_metros} mts.`);
    }

    const updateQuery = 'UPDATE catalogo_telas SET stock_metros = stock_metros - ? WHERE id_tela_referencia = ?';
    await conn.query(updateQuery, [metros_usados, id_tela]);
};