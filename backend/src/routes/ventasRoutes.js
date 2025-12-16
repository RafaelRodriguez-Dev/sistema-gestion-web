import express from 'express';
import { registrarVentaCompleta }  from '../controllers/ventasController.js';

const router = express.Router();

router.post('/directa', registrarVentaCompleta);

export default router;