
import { pool } from '../config/db.js';

// --- Funciones de Lectura (Catálogo de Inventario de telas) ---

// Ver todo el stock de Telas con detalles completos
export const obtenerVarianteTelaPorId = async (id_referencia, conn = pool) => {
    const [rows] = await conn.execute(`
        SELECT 
            it.id_variante_tela, 
            it.id_tela_referencia,
            ct.nombre AS tipo_tela,
            it.color,
            it.stock_metros,
            ct.precio_metro, 
            (it.stock_metros * ct.precio_metro) AS valor_total
        FROM inventario_telas it
        JOIN catalogo_telas ct ON it.id_tela_referencia = ct.id_tela_referencia
        WHERE it.activo = TRUE
    `, [id_referencia]);
    // Devolvemos el primer objeto si existe, si no, null.
    return rows; 
};