import { useState, useEffect } from 'react';

export interface CampoConfig {
    label: string;
    nombre: string;
    tipo: "text" | "number" | "select" | "textarea";
}

interface Props {
    titulo: string;
    endpoint: string;
    datosIniciales: any;
    idKey: string; 
    optionsEndpoint?: string; 
    valoresExtra?: any;
    campos: CampoConfig[];
    onClose:() => void;
    onSuccess:() => void;   
}

export default function ModalEditar({titulo, endpoint, datosIniciales, idKey, optionsEndpoint, valoresExtra, campos, onClose, onSuccess}: Props) {
    
    const [formData, setFormData] = useState(datosIniciales);
    const [categorias, setCategorias] = useState<any[]>([]);


    useEffect(() => {
        if (optionsEndpoint) {
            const token = localStorage.getItem('token'); 
            fetch(`http://localhost:3000/${optionsEndpoint}`, {
                headers: { 'Authorization': `Bearer ${token}` } 
            })
            .then(res => res.json())
            .then(data => {
                const lista = Array.isArray(data) ? data : (data.categorias || []);
                setCategorias(lista);
                console.log("categorias cargadas:", lista);
            });
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const dataFinal = {...formData, ...valoresExtra}; // Combina formData con valoresExtra (si los hay)
        

        try {
            const token = localStorage.getItem('token');
            // Usamos el id_variante o id según lo que venga en el objeto
            const id = datosIniciales[idKey];
            
            const res = await fetch(`http://localhost:3000/${endpoint}/${id}`, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(dataFinal),
            });

            console.log("URL de envío:", `http://localhost:3000/${endpoint}/${id}`);

            if (res.ok) { onSuccess(); onClose(); }
        } catch (error) { console.error('Error al actualizar:', error); }
    };

    return (
        <div className="modal-container absolute right-5 z-50 mt-2 w-[250px] md:w-[400px] rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-5 text-lg font-bold text-center text-gray-800 dark:text-white/90">
                {titulo}
            </h2>
            <form onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                    {campos.map((campo) => {
                        const c = campo as any; 
                        return (
                            <div key={c.nombre} className={c.tipo === 'textarea' ? 'col-span-full' : ''}>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    {c.label}
                                </label>

                                {/* CASO 1: SELECT */}
                                {c.tipo === 'select' ? (
                                    <div className="relative z-20 bg-transparent">
                                        <select
                                            key={categorias.length} 
                                            value={formData[c.nombre] || ''} 
                                            onChange={(e) => setFormData({...formData, [c.nombre]: e.target.value})}
                                            className="dark:bg-dark-900 shadow-theme-xs h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:border-gray-700 dark:text-white/90"
                                        >
                                            <option value="" disabled>Seleccione una opción</option>
                                            {categorias.map(cat => (
                                                <option key={cat.id_categoria} value={cat.id_categoria}>
                                                    {cat.nombre}
                                                </option>
                                            ))}
                                        </select>
                                        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2">
                                            <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                        </span>
                                    </div>
                                ) 
                                /* CASO 2: TEXTAREA */
                                : c.tipo === 'textarea' ? (
                                    <textarea 
                                        value={formData[c.nombre] || ''} 
                                        onChange={(e) => setFormData({...formData, [c.nombre]: e.target.value})}
                                        rows={4}
                                        className="dark:bg-dark-900 shadow-theme-xs w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:border-gray-700 dark:text-white/90"
                                    />
                                ) 
                                /* CASO 3: INPUT NORMAL */
                                : (() => {
                                    const esNumero = c.tipo === 'number';
                                    return (
                                        <input 
                                            type={esNumero ? 'number' : 'text'}
                                            value={formData[c.nombre] || ''}
                                            onChange={(e) => {
                                                const valor = e.target.value;
                                                setFormData({
                                                    ...formData,
                                                    [c.nombre]: esNumero ? (parseFloat(valor) || 0) : valor
                                                });
                                            }}
                                            className="dark:bg-dark-900 shadow-theme-xs h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:border-gray-700 dark:text-white/90"
                                            placeholder={`${c.label}`}
                                        />
                                    );
                                })() /* <--- IMPORTANTE: Estas llaves y paréntesis cierran y ejecutan la función */}
                            </div>
                        );
                    })}

                    <div className='flex items-center gap-2 col-span-full'>
                        <button type="submit" className="col-span-full bg-brand-500 hover:bg-brand-600 h-10 w-full rounded-lg text-sm font-medium text-white transition-colors">
                            Guardar Cambios
                        </button>
                        <button type="button" onClick={onClose} className="col-span-full bg-brand-500 hover:bg-brand-600 h-10 w-full rounded-lg text-sm font-medium text-white transition-colors">
                            Cancelar
                        </button>
                    </div>                  
                </div>
            </form>                            
        </div>
    );

}
