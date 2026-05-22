import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// Importamos también la función extra por si queremos usarla, aunque ahora no se use en el login
import { crearUsuario, buscarPorEmail, buscarPorNombreUsuario } from "../models/usuariosModel.js"; 

// Usa una variable de entorno para esto en producción (process.env.JWT_SECRET)
const JWT_SECRET = 'admin1234'; 

// REGISTRO
export const registrar = async (req, res) => {
    try {
        const { nombre_usuario, nombre_completo, email, password, rol } = req.body;
        
        // Asumimos que buscarPorEmail nos devuelve rows (un array)
        const rowsExistente = await buscarPorEmail(email); 
        if (rowsExistente.length > 0) {
            return res.status(400).json({ mensaje: "El email ya esta registrado" });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        
        // Asegúrate de pasar todos los parámetros necesarios a crearUsuario
        const id = await crearUsuario(nombre_usuario, nombre_completo, email, passwordHash, rol || 'vendedor');
        
        res.status(201).json({ mensaje: "Usuario registrado exitosamente", id_usuario: id });
    } catch (error) {
        console.error(error); // Imprime el error para debug
        res.status(500).json({ mensaje: "Error al registrar usuario", error: error.message });
    }   
};

// LOGIN
export const login = async (req, res) => {
    console.log("BODY RECIBIDO:", req.body);

    try {
        // Permitimos login por email o nombre_usuario
        const { identificador, password } = req.body; 

        // Buscar el usuario: si buscarPorEmail devuelve algo, lo usa. Si no, intenta buscarPorNombreUsuario
        let rows = await buscarPorEmail(identificador);
        if (rows.length === 0) {
            rows = await buscarPorNombreUsuario(identificador);
        }
        
        const usuario = rows[0]; // Tomamos el primer objeto del array devuelto
        console.log("Usuario encontrado:", usuario ? "SÍ" : "NO");

        if (!usuario) {
            //console.log("Password enviado:", password);
            //console.log("Hash en BD:", usuario.password);
            return res.status(401).json({ mensaje: "Usuario o contraseña incorrectos." }); // 401 Unauthorized
        }

        const coincide = await bcrypt.compare(password, usuario.password.trim());
        console.log("¿Coinciden?:", coincide);
        if (!coincide) {
            return res.status(401).json({ mensaje: "Usuario o contraseña incorrectos." }); // 401 Unauthorized
        }

        // Usamos el nombre de columna correcto de tu BD: id_usuarios
        const token = jwt.sign(
            { id: usuario.id_usuarios, rol: usuario.rol }, 
            JWT_SECRET, 
            { expiresIn: "1h" }
        );
        
        res.status(200).json({ 
            mensaje: "Login exitoso", 
            token,
            user: {
                id: usuario.id_usuarios,
                nombre: usuario.nombre_completo,
                nombre_usuario: usuario.nombre_usuario,
                email: usuario.email,
                foto: `https://ui-avatars.com/api/?name=Julieth+Giraldo`,
                rol: usuario.rol
            }
        });

    } catch (error) {
        console.error(error); // Imprime el error para debug
        res.status(500).json({ mensaje: "Error al iniciar sesion", error: error.message });
    }
};
