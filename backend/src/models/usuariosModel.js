import { pool } from '../config/db.js';

//CREAR USUARIO
export const crearUsuario = async (nombre, nombre_completo, email, passwordHash, rol) => {
    const [result] = await pool.query(
        "INSERT INTO usuarios (nombre_usuario, nombre_completo, email, password, rol) VALUES (?,?,?,?,?)",
        [nombre, nombre_completo, email, passwordHash, rol]
    )
    return result.insertId;
};

//BUSCAR USUARIO POR EMAIL
export const buscarPorEmail = async(email) => {
    const [rows] = await pool.query ("SELECT * FROM usuarios WHERE email = ?", [email]);
    return rows;
};

//BUSCAR USUARIO POR NOMBRE
export const buscarPorNombreUsuario = async(email) => {
    const [rows] = await pool.query ("SELECT * FROM usuarios WHERE nombre_usuario = ?", [email]);
    return rows;
};