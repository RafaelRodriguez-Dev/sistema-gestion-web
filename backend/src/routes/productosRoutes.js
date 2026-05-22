import express from 'express';
import { 
    verProductos,
    verBusquedaProducto,
    verProductoPorId, 
    agregarProducto, 
    modificarProducto, 
    borrarProducto,
    getCatalogo,
    getVariantes 
} from '../controllers/productosController.js';

const router = express.Router();

router.get('/', verProductos);
router.get('/buscar/:termino', verBusquedaProducto);
router.get('/:id', verProductoPorId);
router.get('/catalogo/producto', getCatalogo);
router.get('/variantes/:id', getVariantes);
router.post('/', agregarProducto);
router.put('/:id', modificarProducto);
router.delete('/:id', borrarProducto);

export default router;