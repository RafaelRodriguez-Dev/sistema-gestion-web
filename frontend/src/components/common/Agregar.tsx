import { useState, useEffect, useRef } from 'react';
import { CampoConfig } from './Editar';

interface Props {
    titulo: string;
    endpoint: string;
    campos: CampoConfig[];
    onClose:() => void;
    onSuccess:() => void;
    optionsEndpoint?: string;
    valoresExtra?: any;
}

export default function ModalAgregar({titulo, endpoint, campos, onClose, onSuccess, optionsEndpoint, valoresExtra}: Props) {

    //Estado para campos del formulario
    const [formData, setFormData] = useState<any>(() => {
        const init: any = {};
        campos?.forEach(c => init[c.nombre] = '');
        return init;
    });

    const [opciones, setOpciones] = useState<any[]>([]);
    const cargadoRef = useRef(false);

     // Cargar opciones si existen (ej. categorías)
    useEffect(() => {
        if (optionsEndpoint && !cargadoRef.current) {
            fetch(`http://localhost:3000/${optionsEndpoint}`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
            })
            .then(res => res.json())
            .then(data => {
                setOpciones(Array.isArray(data) ? data : (data.categorias || []));
                cargadoRef.current = true;
            });
        }
    }, [optionsEndpoint]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Lógica de generación automática de código (si el campo existe)
        let codigoGenerado = {};
        if (formData.nombre) {
            const iniciales = formData.nombre.substring(0, 3).toUpperCase();
            const num = Math.floor(Math.random() * 900) + 100;
            codigoGenerado = { codigo: `${iniciales}-${num}` };
        }

        const dataFinal = { ...formData, ...codigoGenerado, ...valoresExtra };

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:3000/${endpoint}`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(dataFinal),
            });

            if (res.ok) {
                onSuccess();
                onClose();
            }
        } catch (error) {
            console.error('Error al agregar:', error);
        }
    };

    return (
        <div className="absolute right-0 z-50 mt-2 w-[350px] md:w-[500px] rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-4 text-lg font-bold text-center text-gray-800 dark:text-white">{titulo}</h2>
            <form onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                    {campos.map((c) => (
                        <div key={c.nombre} className={c.tipo === 'textarea' ? 'col-span-full' : ''}>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                {c.label}
                            </label>
                            
                            {c.tipo === 'select' ? (
                                <div className="relative">
                                    <select
                                        required
                                        className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:text-white"
                                        value={formData[c.nombre]}
                                        onChange={(e) => setFormData({ ...formData, [c.nombre]: e.target.value })}
                                    >
                                        <option value="">Seleccione...</option>
                                        {opciones.map(opt => (
                                            <option key={opt.id_categoria || opt.id} value={opt.id_categoria || opt.id}>
                                                {opt.nombre}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ) : c.tipo === 'textarea' ? (
                                <textarea
                                    className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:text-white"
                                    rows={3}
                                    value={formData[c.nombre]}
                                    onChange={(e) => setFormData({ ...formData, [c.nombre]: e.target.value })}
                                />
                            ) : (
                                <input
                                    type={c.tipo}
                                    className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:text-white"
                                    value={formData[c.nombre]}
                                    onChange={(e) => setFormData({ ...formData, [c.nombre]: e.target.value })}
                                />
                            )}
                        </div>
                    ))}
                    <div className="flex gap-3 col-span-full mt-2">
                        <button type="submit" className="w-full bg-brand-500 text-white h-11 rounded-lg">Guardar</button>
                        <button type="button" onClick={onClose} className="w-full border border-gray-300 h-11 rounded-lg dark:text-white">Cancelar</button>
                    </div>
                </div>
            </form>
        </div>
    );
}