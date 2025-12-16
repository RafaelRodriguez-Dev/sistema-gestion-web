import { pool } from '../config/db.js';

// Crear una cotización con sus detalles (transacción)
export const crearCotizacionConDetalles = async (data) => {
    const { cotizacion, detalles } = data;
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // Insertar cotización principal
        const [resultCot] = await connection.execute(
            `INSERT INTO cotizaciones 
            (id_cliente, fecha_cotizacion, estado, subtotal, descuento, total, fecha_valida_hasta, observaciones, creado_por) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                cotizacion.id_cliente,
                cotizacion.fecha_cotizacion,
                cotizacion.estado || 'pendiente',
                cotizacion.subtotal || 0,
                cotizacion.descuento || 0,
                cotizacion.total || 0,
                cotizacion.fecha_valida_hasta || null,
                cotizacion.observaciones || null,
                cotizacion.creado_por || null
            ]
        );

        const id_cotizacion = resultCot.insertId;

        // Insertar detalles
        for (const d of detalles) {
            await connection.execute(
                `INSERT INTO detalle_cotizacion 
                (id_cotizacion, id_producto, id_tela, descripcion, cantidad, ancho, alto, precio_unitario, subtotal, especificaciones)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    id_cotizacion,
                    d.id_producto || null,
                    d.id_tela || null,
                    d.descripcion || null,
                    d.cantidad || 1,
                    d.ancho || null,
                    d.alto || null,
                    d.precio_unitario || 0,
                    d.subtotal || 0,
                    d.especificaciones || null
                ]
            );
        }

        await connection.commit();
        return id_cotizacion;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

// Obtener todas las cotizaciones
export const obtenerCotizaciones = async () => {
    const [rows] = await pool.execute(
        `SELECT c.*, CONCAT(cl.nombre, ' ', cl.apellido) AS cliente_nombre 
         FROM cotizaciones c
         JOIN clientes cl ON c.id_cliente = cl.id_cliente
         ORDER BY c.fecha_cotizacion DESC`
    );
    return rows;
};

// Obtener cotización por ID con detalles
export const obtenerCotizacionPorId = async (id_cotizacion) => {
    const [cotizaciones] = await pool.execute(
        `SELECT c.*, cl.nombre_completo AS cliente_nombre 
         FROM cotizaciones c
         JOIN clientes cl ON c.id_cliente = cl.id_cliente
         WHERE c.id_cotizacion = ?`,
        [id_cotizacion]
    );

    if (cotizaciones.length === 0) return null;

    const [detalles] = await pool.execute(
        `SELECT * FROM detalle_cotizacion WHERE id_cotizacion = ?`,
        [id_cotizacion]
    );

    return { ...cotizaciones[0], detalles };
};

// Actualizar cotización
export const actualizarCotizacion = async (id_cotizacion, datos) => {
    const [result] = await pool.execute(
        `UPDATE cotizaciones 
         SET id_cliente = ?, fecha_cotizacion = ?, estado = ?, subtotal = ?, descuento = ?, total = ?, 
             fecha_valida_hasta = ?, observaciones = ? 
         WHERE id_cotizacion = ?`,
        [
            datos.id_cliente,
            datos.fecha_cotizacion,
            datos.estado,
            datos.subtotal,
            datos.descuento,
            datos.total,
            datos.fecha_valida_hasta,
            datos.observaciones,
            id_cotizacion
        ]
    );
    return result.affectedRows > 0;
};

// Eliminar cotización
export const eliminarCotizacion = async (id_cotizacion) => {
    const [result] = await pool.execute(
        `DELETE FROM cotizaciones WHERE id_cotizacion = ?`,
        [id_cotizacion]
    );
    return result.affectedRows > 0;
};
