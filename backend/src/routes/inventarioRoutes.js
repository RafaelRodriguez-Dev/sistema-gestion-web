import express from 'express';
import { 
    registrarEntradaTela, 
    registrarProduccionProducto, 
    registrarVentaProducto, 
    registrarVariante,
    modificarVariante,       
    borrarVariante,
    listarTodasLasVariantes, 
    verVariante,
    listarVariantesPorProducto              
} from '../controllers/inventarioController.js';

const router = express.Router();

// Rutas CRUD Variantes (Inventario)
router.get('/variantes', listarTodasLasVariantes); // <-- NUEVA RUTA LISTAR
router.get('/variantes/:id_modelo', listarVariantesPorProducto); // <-- NUEVA RUTA LISTAR POR PRODUCTO
router.get('/variantes/:id', verVariante);         // <-- NUEVA RUTA VER POR ID
router.post('/variantes', registrarVariante);
router.put('/variantes/:id', modificarVariante);   
router.delete('/variantes/:id', borrarVariante);  

// Rutas operaciones transaccionales
router.post('/tela/entrada', registrarEntradaTela);
router.post('/produccion/producto', registrarProduccionProducto);
router.post('/venta/producto', registrarVentaProducto);

export default router;

