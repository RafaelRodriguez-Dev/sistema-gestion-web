import express from 'express';
import { 
    verCategorias,
    verBusquedaCategoria,    
    agregarCategoria, 
    modificarCategoria, 
    borrarCategoria 
} from '../controllers/categoriasController.js';

const router = express.Router();

router.get('/', verCategorias);
router.get('/buscar/:termino', verBusquedaCategoria);
router.post('/', agregarCategoria);
router.put('/:id', modificarCategoria);
router.delete('/:id', borrarCategoria);

export default router;