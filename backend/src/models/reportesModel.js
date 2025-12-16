import { pool } from '../config/db.js';

//Reporte de Stock actual de productos con detalles
export const reporteStockProductos = async ()=> {
    const [rows] = await pool.execute (
        `SELECT 
            cp.nombre AS nombre_producto,
            ip.color,
            ip.stock_actual,
            ip.stock_minimo,
            ip.precio_venta,
            (ip.stock_actual * ip.precio_venta) AS valor_inventario_producto
        FROM inventario_productos ip
        JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
        WHERE ip.activo = TRUE
        ORDER BY nombre_producto, color;
    `);
    return rows;
};

//Reporte Stock de telas por tipo y por color
export const reporteStocktelas = async () => {
    const [rows] = await pool.execute (
        `SELECT
            nombre,
            color,
            stock_metros,
            stock_minimo,
            precio_metro,
            (stock_metros * precio_metro) AS valor_inventario_tela
        FROM telas
        WHERE activo = TRUE
        ORDER BY nombre, color;
    `);
    return rows;
};

//Reporte de ventas del mes
export const reporteTotalVentasMes = async () => {
    const [rows] = await pool.execute (`
        SELECT
            SUM(total) AS total_ventas_mes,
            COUNT(id_venta) AS numero_ventas
        FROM ventas_directas
        WHERE YEAR(fecha_venta) = YEAR(CURDATE()) AND MONTH(fecha_venta) = MONTH(CURDATE()) 
        AND estado = 'completada';
    `);
    //Devuelve un solo objeto con los totales
    return rows[0];
};

//Reporte producto mas vendido
export const reporteProductoMasVendido = async () => {
    const [rows] = await pool.execute (`
        SELECT
            cp.nombre AS nombre_producto,
            ip.color,
            SUM(ABS(mi.cantidad)) AS unidades_vendidas
        FROM movimientos_inventario mi
        JOIN inventario_productos ip ON mi.id_producto = ip.id_variante
        JOIN catalogo_productos cp ON ip.id_modelo = cp.id_modelo
        WHERE mi.tipo_movimiento = 'salida_por_venta'
        GROUP BY cp.nombre, ip.color, ip.id_variante
        ORDER BY unidades_vendidas DESC
        LIMIT 1;
    `);
    return rows[0] || null;
};

//Reporte del valor total del inventario de productos
export const reporteValorInventarioTotalProductos = async () =>{
    const [rows] = await pool.execute (`
        SELECT
            SUM(stock_actual * precio_venta) AS valor_total_inventario_productos
        FROM inventario_productos
        WHERE activo = TRUE;
    `);
    return rows [0];
};