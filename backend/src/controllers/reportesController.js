import { 
    reporteStockProductos, 
    reporteStocktelas,
    reporteProductoMasVendido,
    reporteTotalVentasMes, 
    reporteValorInventarioTotalProductos  
} from "../models/reportesModel.js";

         export const verStockProductos = async (req, res) => {
            try {
                const data = await reporteStockProductos();
                res.status(200).json(data);
            } catch (error) {
                res.status(400).json({ error: error.message });
            }
         };

         export const verStockTelas = async (req, res) => {
            try {
                const data = await reporteStocktelas();
                res.status(200).json(data);
            } catch (error) {
                res.status(400).json ({ error: error.message });
            }
         };

         export const verTotalVentasMes = async (req, res) => {
            try {
                const data = await reporteTotalVentasMes();
                res.status(200).json (data);
            } catch (error) {
                res.status(400).json ({ error: error.message });
            }
         };

         export const verProductoMasVendido = async (req, res) => {
            try {
                const data = await reporteProductoMasVendido ();
                res.status(200).json(data);
            } catch (error) { 
                res.status(400).json({ error: error.message });
            }
         };

         export const verInventarioTotalProductos = async (req, res) => {
            try {
                const data = await reporteValorInventarioTotalProductos();
                res.status(200).json(data);
            } catch(error) {
                res.status(400).json({ error: error.message });
            }
         };