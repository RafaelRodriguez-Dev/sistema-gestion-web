import { pool } from '../config/db.js';

// Crear un pedido desde cotización
export const crearPedidoCotizado = async (id_cotizacion, creado_por) => {
    const connection = await pool.getConnection ();
    try {
        await connection.beginTransaction();

        // Obtener los detalles de la cotización 
        const [cotRows] = await connection.execute(
            `SELECT * FROM cotizaciones WHERE id_cotizacion = ?`,
            [id_cotizacion],
        );
        if (cotRows.length === 0) throw new error('Cotizacion no encontrada');

        const cotizacion = cotRows[0];

        // insertar pedido
        const [resPed] = await connection.execute(
            `INSERT INTO pedidos
            (id_cotizacion, id_cliente, fecha_pedido, estado, fecha_entrega, total, observaciones, creado_por)
            VALUES (?, ?, NOW(), ?, ?, ?, ?, ?)`,
            [
                cotizacion.id_cotizacion,
                cotizacion.id_cliente,
                'pendiente',
                cotizacion.fecha_valida_hasta,
                cotizacion.total,
                cotizacion.observaciones,
                creado_por
            ]
        );

        const id_pedido = resPed.insertId;

        // Pasar detalles de cotizacion a detalles de pedido
        const [detRows] = await connection.execute(
            `SELECT * FROM detalle_cotizacion WHERE id_cotizacion = ?`,
            [id_cotizacion],
        );

        for (const d of detRows) {
            await connection.execute(
                `INSERT INTO detalle_pedido 
                (id_pedido, id_producto, id_tela, descripcion, cantidad, ancho, alto, precio_unitario, subtotal, especificaciones)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    id_pedido,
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

        // Actualizar el estado de la cotizacion aceptada
        await connection.execute(
            `UPDATE cotizaciones SET estado = 'aceptada' WHERE id_cotizacion = ?`,
            [id_cotizacion]
        );

        await connection.commit();
        return id_pedido;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

// Listar todos los pedidos
export const obtenerPedidos = async () => {
    const [rows] = await pool.execute(
        `SELECT p.*, CONCAT(cl.nombre, ' ', cl.apellido) AS cliente_nombre 
         FROM pedidos p
         JOIN clientes cl ON p.id_cliente = cl.id_cliente
         ORDER BY p.fecha_pedido DESC`
    );
    return rows;
};

// Obtener pedido por ID con detalles
export const obtenerPedidoPorId = async (id_pedido) => {
    const [pedRows] = await pool.execute(
        `SELECT p.*, cl.nombre_completo AS cliente_nombre 
         FROM pedidos p
         JOIN clientes cl ON p.id_cliente = cl.id_cliente
         WHERE p.id_pedido = ?`,
        [id_pedido]
    );

    if (pedRows.length === 0) return null;

    const [detRows] = await pool.execute(
        `SELECT * FROM detalle_pedido WHERE id_pedido = ?`,
        [id_pedido]
    );

    return { ...pedRows[0], detalles: detRows };
};

// Actualizar estado del pedido o fecha de entrega
export const actualizarPedido = async (id_pedido, datos) => {
    const [result] = await pool.execute(
        `UPDATE pedidos 
         SET estado = ?, fecha_entrega = ?, observaciones = ? 
         WHERE id_pedido = ?`,
        [
            datos.estado,
            datos.fecha_entrega,
            datos.observaciones,
            id_pedido
        ]
    );
    return result.affectedRows > 0;
};

// Eliminar pedido
export const eliminarPedido = async (id_pedido) => {
    const [result] = await pool.execute(
        `DELETE FROM pedidos WHERE id_pedido = ?`,
        [id_pedido]
    );
    return result.affectedRows > 0;
};
