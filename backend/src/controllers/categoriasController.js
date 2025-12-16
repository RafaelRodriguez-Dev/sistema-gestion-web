import {
    obtenerCategorias,
    buscarCategoria,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
} from '../models/categoriasModel.js';

// Categorias existentes
export const verCategorias = async (req, res) => {
    try {
        const categorias = await obtenerCategorias();
        res.json(categorias);
    } catch (error) {
        res.status(500).json({ mensaje : 'Error al obtener las categorias', error});
    }
};

// Buscar categoria por nombre
export const verBusquedaCategoria = async (req, res) => {
    try {
        const { termino } = req.params;
        const categoria = await buscarCategoria(termino);
        if (categoria) {
            res.json(categoria);
        } else {
            res.status (404).json({ mensaje: 'Categoria no encontrado'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar la categoria', error});
    }
};

// Crear una nueva categoria
export const agregarCategoria = async (req, res) => {
    try {
        const { nombre } = req.body;
        const id = await crearCategoria(nombre);
        res.status(201).json({mensaje: 'Categoria creada', id });
    } catch (error) {
        res.status(500).json({mensaje: 'Error al crear categoria', error});
    }
};

//Actualizar una categoria
export const modificarCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre } = req.body;
        const actualizado = await actualizarCategoria(id, nombre);
        if (actualizado) {
            res.json({ mensaje: 'Categoria actualizada'});
        } else {
            res.status(404).json({ mensaje: 'Categoria no encontrada'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la categoria', error});
    }
};

//Eliminar categoria
export const borrarCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await eliminarCategoria(id);
        if (eliminado) {
            res.json({ mensaje: 'Categoria eliminada'});
        } else {
            res.status(404).json({ mensaje: 'Categoria no encontrada'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la categoria'});
    }
};