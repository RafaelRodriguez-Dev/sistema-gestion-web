import express from 'express';
import { 
    registrarEntradaTela, 
    registrarProduccionProducto, 
    registrarVentaProducto, 
    registrarVariante,
    modificarVariante,       
    borrarVariante,
    listarTodasLasVariantes, 
    verVariante              
} from '../controllers/inventarioController.js';

const router = express.Router();

// Rutas CRUD Variantes (Inventario)
router.get('/variante', listarTodasLasVariantes); // <-- NUEVA RUTA LISTAR
router.get('/variante/:id', verVariante);         // <-- NUEVA RUTA VER POR ID
router.post('/variante', registrarVariante);
router.put('/variante/:id', modificarVariante);   
router.delete('/variante/:id', borrarVariante);  

// Rutas operaciones transaccionales
router.post('/tela/entrada', registrarEntradaTela);
router.post('/produccion/producto', registrarProduccionProducto);
router.post('/venta/producto', registrarVentaProducto);

export default router;

