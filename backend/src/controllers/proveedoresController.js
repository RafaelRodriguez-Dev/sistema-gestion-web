import {
    obtenerProveedores,
    obtenerProveedorPorId,
    buscarProveedor,
    crearProveedor,
    actualizarProveedor,
    eliminarProveedor
} from '../models/proveedoresModel.js';

// Proveedores activos
export const verProveedores = async (req, res) => {
    try {
        const proveedores = await obtenerProveedores();
        res.json(proveedores);
    } catch (error) {
        res.status(500).json({ mensaje : 'Error al obtener proveedores', error});
    }
};

// Buscar proveedor por nombre o correo
export const verBusquedaProveedor = async (req, res) => {
    try {
        const { termino } = req.params;
        const proveedor = await buscarProveedor(termino);
        if (proveedor) {
            res.json(proveedor);
        } else {
            res.status (404).json({ mensaje: 'Proveedor no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar el proveedor', error});
    }
};

// Buscar proveedor por Id
export const verProveedorPorId = async (req, res) => {
    try {
        const { id_proveedor } = req.params;
        const proveedor = await obtenerProveedorPorId(id_proveedor);
        if (proveedor) {
            res.json(proveedor);
        } else {
            res.status (404).json({ mensaje: 'Proveedor no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el proveedor', error});
    }
};

// Crear un proveedor nuevo
export const agregarProveedor = async (req, res) => {
    try {
        const nuevoProveedor = req.body;
        const id_proveedor = await crearProveedor(nuevoProveedor);
        res.status(201).json({mensaje: 'Nuevo proveedor creado', id_proveedor });
    } catch (error) {
        res.status(500).json({mensaje: 'Error al crear el proveedor', error});
    }
};

//Actualizar info de proveedor
export const modificarProveedor = async (req, res) => {
    try {
        const { id_proveedor } = req.params;
        const campos = req.body;
        const actualizado = await actualizarProveedor(id_proveedor, campos);
        if (actualizado) {
            res.json({ mensaje: 'Información del proveedor actualizada'});
        } else {
            res.status(404).json({ mensaje: 'Proveedor no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la información del proveedor', error});
    }
};

//Eliminar proveedor
export const borrarProveedor = async (req, res) => {
    try {
        const { id_proveedor } = req.params;
        const eliminado = await eliminarProveedor(id_proveedor);
        if (eliminado) {
            res.json({ mensaje: 'Proveedor eliminado'});
        } else {
            res.status(404).json({ mensaje: 'Proveedor no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el proveedor'});
    }
};