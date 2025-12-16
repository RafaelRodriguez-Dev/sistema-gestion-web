import {
    obtenerPedidos,
    obtenerPedidoPorId,
    crearPedidoCotizado,
    actualizarPedido,
    eliminarPedido
} from '../models/pedidosModel.js';

// Pedidos realizados
export const verPedidos = async (req, res) => {
    try {
        const pedidos = await obtenerPedidos();
        res.json(pedidos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los pedidos', error });
    }
};

// Buscar pedido por ID
export const verPedidoPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const pedido = await obtenerPedidoPorId(id);
        if (!pedido) {
            return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        }
        res.json(pedido);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el pedido', error });
    }
};

// Crear solicitud de pedido nueva
export const agregarPedido = async (req, res) => {
    try {
        const { id_cotizacion, creado_por} = req.body;
        if (!id_cotizacion || !creado_por) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        const id = await crearPedidoCotizado(id_cotizacion, creado_por);
        res.status(201).json({ mensaje: 'Nuevo pedido creado', id });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el pedido', error });
    }
};

// Modificar pedido
export const modificarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        const campos = req.body;
        const modificar = await actualizarPedido(id, campos);
        if (modificar) {
            res.json({ mensaje: 'Pedido actualizado' });
        } else {
            res.status(404).json({ mensaje: 'Pedido no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al modificar el pedido', error });
    }
};

// Eliminar pedido
export const borrarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await eliminarPedido(id);
        if (eliminado) {
            res.json({ mensaje: 'Pedido eliminado' });
        } else {
            res.status(404).json({ mensaje: 'Pedido no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el pedido', error });
    }
};
