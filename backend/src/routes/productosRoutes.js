import express from 'express';
import { 
    verProductos,
    verBusquedaProducto,
    verProductoPorId, 
    agregarProducto, 
    modificarProducto, 
    borrarProducto 
} from '../controllers/productosController.js';

const router = express.Router();

router.get('/', verProductos);
router.get('/buscar/:termino', verBusquedaProducto);
router.get('/:id', verProductoPorId);
router.post('/', agregarProducto);
router.put('/:id', modificarProducto);
router.delete('/:id', borrarProducto);

export default router;