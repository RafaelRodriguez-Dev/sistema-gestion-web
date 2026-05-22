import { useState, useEffect } from 'react';

interface Props {
    producto: any;
    onClose:() => void;
    onSuccess:() => void;
}

export default function ModalEditarProducto({producto, onClose, onSuccess}: Props) {

    const [isOptionSelected, setIsOptionSelected] = useState(false);

    const [categorias, setCategorias] = useState<any[]>([]);

    //Estado para campos del formulario
    const [formData, setFormData] = useState({
        id_categoria: producto?.id_categoria || '',
        nombre: producto?.nombre || producto?.nombre_producto || '',
        tipo: producto?.tipo || '',        
        consumo_tela: producto?.consumo_tela || producto?.tela_gastada_unidad || '',
        costo_mano_obra: producto?.costo_mano_obra || producto?.costo_fabricacion_unidad || '',
        descripcion: producto?.descripcion || '',
        precio_venta: producto?.precio_venta || '',
    });

    useEffect(() => {
        const cargarCategorias = async () => {
            try {
                const res = await fetch('http://localhost:3000/categorias');
                const data = await res.json();
                console.log("CONTENIDO DE CATEGORIAS:", data[0]);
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

        const dataFinal = {
            ...formData,
            unidad_medida: "Unidad",
            fabricable: 1,
            requiere_medidas: 0
        };
            //console.log("DATOS A ENVIAR:", dataFinal); // Prueba
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:3000/productos/${producto.id}`, {
                method: 'PUT',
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
                        <input type="text" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Ingrese nuevo nombre"/>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Categoria
                        </label>
                        <div className="relative z-20 bg-transparent">
                            <select value={formData.id_categoria} onChange={(e) => setFormData({...formData, id_categoria: e.target.value})} className={`dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 transition-colors ${isOptionSelected ? 'text-gray-800 dark:text-white/90' : 'text-gray-400 dark:text-white/30'}`}>
                                <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                Selecccione una Categoria
                                </option>
                                {categorias.map(cat => (
                                    <option key={cat.id || cat.id_categoria} value={cat.id || cat.id_categoria}>{cat.nombre}</option>
                                ))}
                                {/* <option value="Toldillo" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                Toldillos
                                </option>
                                <option value="Tela" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                Tela
                                </option>
                                <option value="Soportes" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                Soportes
                                </option> */}
                            </select>
                            <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </span>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 col-span-full'>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                            Tela por Unidad (m)
                            </label>
                            <input type="number" value={formData.consumo_tela} onChange={(e) => setFormData({...formData, consumo_tela: parseFloat(e.target.value) || 0})} className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Cantidad"/>
                        </div>
                        
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Costo Fabricación
                            </label>
                            <input type="text" value={formData.costo_mano_obra} onChange={(e) => setFormData({...formData, costo_mano_obra: parseFloat(e.target.value) || 0})} className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Ingrese Valor"/>
                        </div>

                        {/* <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Precio de venta
                            </label>
                            <input type="number" value={formData.precio_venta} onChange={(e) => setFormData({...formData, precio_venta: e.target.value})} id="" className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Ingrese Valor"/>
                        </div> */}
                    </div>
                
                    <div className="col-span-full">
                        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                            Descripción
                        </label>
                        <textarea value={formData.descripcion} onChange={(e) => setFormData({...formData, descripcion: e.target.value})} placeholder="Descripción breve del articulo (opcional)" rows={6} className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"></textarea>
                    </div>

                    <button className="col-span-full bg-brand-500 hover:bg-brand-600 h-10 w-full rounded-lg text-sm font-medium text-white">
                        Editar
                    </button>
                </div>
            </form>                            
        </div>
    );

}