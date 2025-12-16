import {
    obtenerCotizaciones,
    obtenerCotizacionPorId,
    crearCotizacionConDetalles,
    actualizarCotizacion,
    eliminarCotizacion
} from '../models/cotizacionesModel.js';

// Cotizaciones realizadas
export const verCotizaciones = async (req, res) => {
    try {
        const cotizaciones = await obtenerCotizaciones();
        res.json(cotizaciones);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las cotizaciones', error });
    }
};

// Buscar cotización por ID
export const verCotizacionPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const cotizacion = await obtenerCotizacionPorId(id);
        if (!cotizacion) {
            return res.status(404).json({ mensaje: 'Cotización no encontrada' });
        }
        res.json(cotizacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener cotización', error });
    }
};

// Crear cotización nueva
export const agregarCotizacion = async (req, res) => {
    try {
        const nuevaCotizacion = req.body;
        const id = await crearCotizacionConDetalles(nuevaCotizacion);
        res.status(201).json({ mensaje: 'Nueva cotización creada', id });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear cotización', error });
    }
};

// Modificar cotización
export const modificarCotizacion = async (req, res) => {
    try {
        const { id } = req.params;
        const campos = req.body;
        const modificar = await actualizarCotizacion(id, campos);
        if (modificar) {
            res.json({ mensaje: 'Cotización modificada' });
        } else {
            res.status(404).json({ mensaje: 'Cotización no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al modificar la cotización', error });
    }
};

// Eliminar cotización
export const borrarCotizacion = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await eliminarCotizacion(id);
        if (eliminado) {
            res.json({ mensaje: 'Cotización eliminada' });
        } else {
            res.status(404).json({ mensaje: 'Cotización no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la cotización', error });
    }
};
