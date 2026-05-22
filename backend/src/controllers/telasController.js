import {
    obtenerTelas,
    obtenerTelaPorId,
    crearTela,
    actualizarTela,
    eliminarTela,
    buscarTela
} from '../models/telasModel.js';

// Telas en existencia
export const verTelas = async (req, res) => {
    try {
        const Telas = await obtenerTelas();
        res.json(Telas);
    } catch (error) {
        console.error("ERROR EN verTelas:", error.message);
        res.status(500).json({ mensaje : 'Error al obtener las telas', error});
    }
};

// Buscar tela por Id
export const verTelaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const tela = await obtenerTelaPorId(id);
        if (tela) {
            res.json(tela);
        } else {
            res.status (404).json({ mensaje: 'Tela no encontrada'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener la tela', error});
    }
};

// Buscar tela por nombre
export const verBusquedaTela = async (req, res) => {
    try {
        const { termino } = req.params;
        const tela = await buscarTela(termino);
        if (tela) {
            res.json(tela);
        } else {
            res.status (404).json({ mensaje: 'Tela no encontrada'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar la tela', error});
    }
};

// Agregar tela nueva
export const agregarTela = async (req, res) => {
    try {
        const nuevaTela = req.body;
        const id = await crearTela(nuevaTela);
        res.status(201).json({mensaje: 'Tela agregada', id });
    } catch (error) {
        res.status(500).json({mensaje: 'Error al agregar la tela nueva', error});
    }
};

//Actualizar tela
export const modificarTela = async (req, res) => {
    try {
         // 1. CAPTURA EL ID DE LA URL
        const { id } = req.params; 
        const campos = req.body;

        // 2. PASA ESE ID A LA FUNCIÓN DEL MODELO
        const actualizado = await actualizarTela(id, campos);
        if (actualizado) {
            res.json({ mensaje: 'Información de tela actualizada'});
        } else {
            res.status(404).json({ mensaje: 'Tela no encontrada'});
        }
    } catch (error) {
        // Imprime el error en la terminal para que puedas verlo
        console.error("Error en modificarTela:", error);
        res.status(500).json({ mensaje: 'Error al actualizar la información de la tela', error});
    }
};

//Eliminar Tela
export const borrarTela = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await eliminarTela(id);
        if (eliminado) {
            res.json({ mensaje: 'Tela eliminada'});
        } else {
            res.status(404).json({ mensaje: 'Tela no encontrada'});
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la tela'});
    }
};