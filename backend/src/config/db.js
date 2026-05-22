
//Importación de librerias
import dotenv from 'dotenv';
dotenv.config();
import mysql from 'mysql2/promise';


console.log("DEBUG - Usuario de BD:", process.env.DB_USER);

//Conexión base de datos
export const pool = mysql.createPool ({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

console.log('conexion a mysql establecida');