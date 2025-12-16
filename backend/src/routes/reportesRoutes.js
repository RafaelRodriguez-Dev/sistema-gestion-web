import express from 'express';
import { 
    verStockProductos,
    verStockTelas,
    verTotalVentasMes,
    verProductoMasVendido,
    verInventarioTotalProductos
} from '../controllers/reportesController.js'

const router = express.Router();

router.get('/stock/productos', verStockProductos);
router.get('/stock/telas', verStockTelas);
router.get('/ventas-mes', verTotalVentasMes);
router.get('/mas-vendido', verProductoMasVendido);
router.get('/valor-total-prod', verInventarioTotalProductos);

export default router;