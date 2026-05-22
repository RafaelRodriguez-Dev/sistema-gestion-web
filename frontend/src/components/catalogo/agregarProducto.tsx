import { useState, useEffect } from 'react';


interface Props {
    onClose:() => void;
    onSuccess:() => void;
}

// Para que el mapeo de categorias funcione
interface Categoria {
    id_categoria: number;
    nombre: string;
}

export default function ModalAgregarProducto({onClose, onSuccess}: Props) {

    //Estado para campos del formulario
    const [formData, setFormData] = useState({
        id_categoria: '',
        nombre: '',
        tipo: '',        
        consumo_tela: '',
        costo_mano_obra: '',
        descripcion: '',
        
    });

    //Cargar categorias desde la base de datos
    const [categorias, setCategorias] = useState<Categoria[]>([]);


    useEffect(() => {
        const cargarCategorias = async () => {
            try {
                const res = await fetch('http://localhost:3000/categorias');
                const data = await res.json();
                setCategorias(data);
            } catch (error) {
                console.error('Error al cargar categorias:', error);
            }
        };
        cargarCategorias();
    }, []);

    //Manejo de envio de datos del formulario
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('enviando datos', formData);

        // Lógica para el Código: Tomar las 3 primeras letras y ponerlas en MAYÚSCULAS
        const iniciales = formData.nombre.substring(0, 3).toUpperCase();
        // Generar un número aleatorio de 3 cifras (como 001, 045, etc.) para la prueba
        const numeroAleatorio = Math.floor(Math.random() * 900) + 100; 
        const codigoGenerado = `${iniciales}-${numeroAleatorio}`;

        const dataFinal = {
            ...formData,
            id_categoria: formData.id_categoria,
            codigo: codigoGenerado,
            nombre: formData.nombre,
            tipo: formData.tipo,
            unidad_medida: "Unidad",
            consumo_tela: formData.consumo_tela,
            costo_mano_obra: formData.costo_mano_obra,
            descripcion: formData.descripcion,
            fabricable: 1,
            requiere_medidas: 0,
            activo: 1
        };
            //console.log("DATOS A ENVIAR:", dataFinal); // Prueba
        try {
            const token = localStorage.getItem('token');
            const res = await fetch("http://localhost:3000/productos", {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(dataFinal),
            });

            if (res.ok) {
                onSuccess(); //Refrescael formulario
                onClose(); //cierra el modal
            }
        } catch (error) {
            console.error('Error al agregar producto:', error);
        }
    };

    return (
        <div className="absolute right-0 z-10 mt-2 w-[350px] md:w-[500px] rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <form onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                    <div>
                        <label form="product-name" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Nombre Producto</label>
                        <input
                             type="text"
                             required
                             id="product-name"
                             className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                             placeholder="Ingrese Nombre"
                             value={formData.nombre}
                             onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Categoria
                        </label>
                        <div className="relative z-20 bg-transparent">
                            <select
                                required
                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 transition-colors text-gray-800 dark:text-white/90"                                value={formData.id_categoria}
                                onChange={(e) => {
                                    setFormData({...formData, id_categoria: e.target.value});
                                }}
                            >
                                <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                Selecccione una Categoria
                                </option>
                                {categorias.map(cat => (
                                    <option key={cat.id_categoria} value={cat.id_categoria} className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                        {cat.nombre}
                                    </option>
                                ))}
                            </select>
                            <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </span>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 col-span-full'>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                            Tela por Unidad (m)
                            </label>
                            <input
                                 type="number"
                                 id=""
                                 className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                 placeholder="Cantidad"
                                 value={formData.consumo_tela}
                                 onChange={(e) => setFormData({...formData, consumo_tela:e.target.value})}
                            />
                        </div>
                        
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Costo Fabricación
                            </label>
                            <input
                                 type="number"
                                 id=""
                                 className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                 placeholder="Ingrese Valor"
                                 value={formData.costo_mano_obra}
                                 onChange={(e) => setFormData({...formData, costo_mano_obra:e.target.value})}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Tipo de Producto
                            </label>
                            <input
                                type="text"
                                id=""
                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                placeholder="Ingrese Tipo"
                                value={formData.tipo}
                                onChange={(e) => setFormData({...formData, tipo:e.target.value})}
                            />
                        </div> 
                    </div>

                    <div className="col-span-full">
                        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                            Descripción
                        </label>
                        <textarea
                             placeholder="Descripción breve del articulo (opcional)"
                             rows={3}
                             className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                             value={formData.descripcion}
                             onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                        />
                    </div>

                    <div className='flex justify-end gap-4 col-span-full'>
                        <button type="submit" className="bg-brand-500 hover:bg-brand-600 h-10 px-8 rounded-lg text-sm font-medium text-white">
                             Agregar
                        </button>
                        <button  onClick={() => onClose()} type="button" className="bg-brand-500 hover:bg-brand-600 h-10 px-6 rounded-lg text-sm font-medium text-white">
                             Cancelar
                        </button>
                    </div>
                </div>
            </form>                            
        </div>
    );
}