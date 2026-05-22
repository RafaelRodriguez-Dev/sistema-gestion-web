import express from 'express';

import { verVarianteTela } from '../controllers/inventarioTelasController.js';

const router = express.Router();

// Rutas CRUD Variantes de Telas
router.get('/variantes/:id', verVarianteTela); // <-- NUEVA RUTA VER POR ID

export default router; 