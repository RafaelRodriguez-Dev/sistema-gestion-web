import express from 'express';
import { 
    verClientes,
    verClientePorId, 
    verBusquedaCliente,
    agregarCliente, 
    modificarCliente, 
    borrarCliente 
} from '../controllers/clientesController.js';

const router = express.Router();

router.get('/', verClientes);
router.get('/buscar/:termino', verBusquedaCliente);
router.get('/:id', verClientePorId);
router.post('/', agregarCliente);
router.put('/:id_cliente', modificarCliente);
router.delete('/:id_cliente', borrarCliente);

export default router;