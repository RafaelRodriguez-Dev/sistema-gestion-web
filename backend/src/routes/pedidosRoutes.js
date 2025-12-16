import express from 'express';
import { 
    verPedidos,
    verPedidoPorId,    
    agregarPedido, 
    modificarPedido, 
    borrarPedido, 
} from '../controllers/pedidosController.js';

const router = express.Router();

router.get('/', verPedidos);
router.get('/buscar/:termino', verPedidoPorId);
router.post('/', agregarPedido);
router.put('/:id', modificarPedido);
router.delete('/:id', borrarPedido);

export default router;