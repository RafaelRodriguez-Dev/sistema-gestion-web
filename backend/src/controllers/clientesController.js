import {
    obtenerClientes,
    obtenerClientePorId,
    buscarCliente,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from '../models/clientesModel.js';

// Clientes activos
export const verClientes = async (req, res) => {
    try {
        const clientes = await obtenerClientes();
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ mensaje : 'Error al obtener clientes', error});
    }
};

// Buscar cliente por nombre o correo
export const verBusquedaCliente = async (req, res) => {
    try {
        const { termino } = req.params;
        const cliente = await buscarCliente(termino);
        if (cliente) {
            res.json(cliente);
        } else {
            res.status (404).json({ mensaje: 'Clientte no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar el cliente', error});
    }
};

// Buscar cliente por Id
export const verClientePorId = async (req, res) => {
    try {
        const { id_cliente } = req.params;
        const cliente = await obtenerClientePorId(id_cliente);
        if (cliente) {
            res.json(cliente);
        } else {
            res.status (404).json({ mensaje: 'Cliente no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el cliente', error});
    }
};

// Crear un cliente nuevo
export const agregarCliente = async (req, res) => {
    try {
        const nuevoCliente = req.body;
        const id_cliente = await crearCliente(nuevoCliente);
        res.status(201).json({mensaje: 'Nuevo cliente creado', id_cliente });
    } catch (error) {
        res.status(500).json({mensaje: 'Error al crear el cliente', error});
    }
};

//Actualizar info de cliente
export const modificarCliente = async (req, res) => {
    try {
        const { id_cliente } = req.params;
        const campos = req.body;
        const actualizado = await actualizarCliente(id_cliente, campos);
        if (actualizado) {
            res.json({ mensaje: 'Inforamción del cliente actualizado'});
        } else {
            res.status(404).json({ mensaje: 'Cliente no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la información del cliente', error});
    }
};

//Eliminar cliente
export const borrarCliente = async (req, res) => {
    try {
        const { id_cliente } = req.params;
        const eliminado = await eliminarCliente(id_cliente);
        if (eliminado) {
            res.json({ mensaje: 'Cliente eliminado'});
        } else {
            res.status(404).json({ mensaje: 'Cliente no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el cliente'});
    }
};