import express from 'express';
import { 
    verProveedores,
    verProveedorPorId, 
    verBusquedaProveedor,
    agregarProveedor, 
    modificarProveedor, 
    borrarProveedor 
} from '../controllers/proveedoresController.js';

const router = express.Router();

router.get('/', verProveedores);
router.get('/buscar/:termino', verBusquedaProveedor);
router.get('/:id', verProveedorPorId);
router.post('/', agregarProveedor);
router.put('/:id', modificarProveedor);
router.delete('/:id', borrarProveedor);

export default router;