import {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    buscarProducto
} from '../models/productosModel.js';

// Productos en existencia
export const verProductos = async (req, res) => {
    try {
        const productos = await obtenerProductos();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje : 'Error al obtener los productos', error});
    }
};

// Buscar un producto por Id
export const verProductoPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const producto = await obtenerProductoPorId(id);
        if (producto) {
            res.json(producto);
        } else {
            res.status (404).json({ mensaje: 'Producto no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el producto', error});
    }
};

// Buscar producto por nombre
export const verBusquedaProducto = async (req, res) => {
    try {
        const { termino } = req.params;
        const producto = await buscarProducto(termino);
        if (producto) {
            res.json(producto);
        } else {
            res.status (404).json({ mensaje: 'Producto no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar el producto', error});
    }
};

// Crear un producto nuevo
export const agregarProducto = async (req, res) => {
    try {
        const nuevoProducto = req.body;
        const id = await crearProducto(nuevoProducto);
        res.status(201).json({mensaje: 'Producto creado', id });
    } catch (error) {
        res.status(500).json({mensaje: 'Error al crear el producto', error});
    }
};

//Actualizar un producto
export const modificarProducto = async (req, res) => {
    try {
        const campos = req.body;
        const actualizado = await actualizarProducto(id, campos);
        if (actualizado) {
            res.json({ mensaje: 'Producto actualizado'});
        } else {
            res.status(404).json({ mensaje: 'Producto no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el producto', error});
    }
};

//Eliminar producto
export const borrarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await eliminarProducto(id);
        if (eliminado) {
            res.json({ mensaje: 'Producto eliminado'});
        } else {
            res.status(404).json({ mensaje: 'Producto no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el producto'});
    }
};