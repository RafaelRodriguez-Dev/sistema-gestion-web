import express from 'express';
import { 
    verTelas,
    verBusquedaTela,
    verTelaPorId, 
    agregarTela, 
    modificarTela, 
    borrarTela 
} from '../controllers/telasController.js';

const router = express.Router();

router.get('/', verTelas);
router.get('/buscar/:termino', verBusquedaTela);
router.get('/:id', verTelaPorId);
router.post('/', agregarTela);
router.put('/:id', modificarTela);
router.delete('/:id', borrarTela);

export default router;