
import 'dotenv/config';
import express from "express";
import { pool } from "./config/db.js";
import cors from "cors";
import categoriasRoutes from "./routes/categoriaRoutes.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import productosRoutes from "./routes/productosRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import cotizacionesRoutes from "./routes/cotizacionesRoutes.js";
import pedidosRoutes from "./routes/pedidosRoutes.js";
import telasRoutes from "./routes/telasRoutes.js";
import proveedoresRoutes from "./routes/proveedoresRoutes.js"
import inventarioRoutes from "./routes/inventarioRoutes.js";
import inventarioTelaRoutes from "./routes/inventarioTelaRoutes.js";
import ventasRoutes from "./routes/ventasRoutes.js";
import reportesRoutes from "./routes/reportesRoutes.js";



const app = express();
app.use(cors());
app.use(express.json());



// Prueba de conexion
app.get("/test-db", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT NOW() as fecha;");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error:error.message });
    }
});

//Rutas disponibles
app.use('/categorias', categoriasRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/productos', productosRoutes);
app.use('/clientes', clientesRoutes);
app.use('/cotizaciones', cotizacionesRoutes);
app.use('/pedidos', pedidosRoutes);
app.use('/telas', telasRoutes);
app.use('/proveedores', proveedoresRoutes);
app.use('/inventario', inventarioRoutes);
app.use('/inv-telas', inventarioTelaRoutes);
app.use('/ventas', ventasRoutes);
app.use('/reportes', reportesRoutes);

//Inicio del servidor
app.listen(3000, () => console.log("Servidor backend en puerto 3000"));


