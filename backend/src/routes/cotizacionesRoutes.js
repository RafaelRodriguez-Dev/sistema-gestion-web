import express from 'express';
import { 
    verCotizaciones,
    verCotizacionPorId,    
    agregarCotizacion, 
    modificarCotizacion, 
    borrarCotizacion 
} from '../controllers/cotizacionesController.js';

const router = express.Router();

router.get('/', verCotizaciones);
router.get('/buscar/:termino', verCotizacionPorId);
router.post('/', agregarCotizacion);
router.put('/:id', modificarCotizacion);
router.delete('/:id', borrarCotizacion);

export default router;