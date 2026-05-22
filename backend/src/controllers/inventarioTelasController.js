import { pool } from '../config/db.js';

import { obtenerVarianteTelaPorId } from '../models/inventarioTelasModel.js';

//CRUD de variantes de telas

// Ver una variante específica por su ID
export const verVarianteTela = async (req, res) => {
    console.log("¡RUTA ALCANZADA! con id:", req.params.id, "!"); // Log para verificar el ID recibido
    try {
        const { id } = req.params; //ID del catalogo de telas
        const variante = await obtenerVarianteTelaPorId(id);
        if (!variante) {
            return res.status(404).json({ message: 'Variante no encontrada.' });
        }
        res.status(200).json(variante);
    } catch (error) {
        console.error("❌ Error en verVarianteTela:", error.message);
        res.status(500).json({ error: error.message });
    }
};