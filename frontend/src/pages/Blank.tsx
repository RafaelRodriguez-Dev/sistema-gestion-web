import { useState, useRef } from 'react';
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

export default function MovimientoIndividual() {

    //**ESTADOS***
        
            //Logica para mostrar/ocultar agregar producto
            const [showModifyProduct, setShowModifyProduct] = useState(false);
            const addProductRef = useRef(null);
            
            const [isOptionSelected, setIsOptionSelected] = useState(false);
    return (
        <div>
            <PageMeta
                title="React.js Blank Dashboard | TailAdmin - Next.js Admin Dashboard Template"
                description="This is React.js Blank Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
            />
            <PageBreadcrumb pageTitle="Detalles" />
                <div className="w-full rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                    <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                        <h3 className="text-theme-xl font-medium text-gray-800 dark:text-white/90">
                            Detalle Producto
                        </h3>

                        <div className="flex items-center gap-6">
                            <h4 className="text-base font-medium text-gray-700 dark:text-gray-400">
                                ID : #006
                            </h4>

                            <div className='relative'>
                                <button onClick={() => setShowModifyProduct(!showModifyProduct)} type='button' className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white transition">
                                    Editar Producto
                                </button>
                                {showModifyProduct && (
                                    <div ref={addProductRef} className="absolute right-0 z-10 mt-2 w-[350px] md:w-[500px] rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                                        <form>
                                            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                                                <div>
                                                    <label form="product-name" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Nombre Producto</label>
                                                    <input type="text" id="product-name" className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Ingrese nuevo articulo"/>
                                                </div>

                                                <div>
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Categoria
                                                    </label>
                                                    <div className="relative z-20 bg-transparent">
                                                        <select defaultValue="" onChange={() => setIsOptionSelected(true)} className={`dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 transition-colors ${isOptionSelected ? 'text-gray-800 dark:text-white/90' : 'text-gray-400 dark:text-white/30'}`}>
                                                            <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Selecccione una Categoria
                                                            </option>
                                                            <option value="Toldillo" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Toldillos
                                                            </option>
                                                            <option value="Tela" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Tela
                                                            </option>
                                                            <option value="Soportes" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Soportes
                                                            </option>
                                                        </select>
                                                        <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                                            <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                            </svg>
                                                        </span>
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Tipo de Tela
                                                    </label>
                                                    <div className='relative z-20 bg-transparent'>
                                                        <select defaultValue="" onChange={() => setIsOptionSelected(true)} className={`dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 transition-colors ${isOptionSelected ? 'text-gray-800 dark:text-white/90' : 'text-gray-400 dark:text-white/30'}`}>
                                                            <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Selecccione tipo de tela
                                                            </option>
                                                            <option value="Mosquitero" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Mosquitero
                                                            </option>
                                                            <option value="marquesa" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Marquesa
                                                            </option>
                                                            <option value="Muselina" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Muselina
                                                            </option>
                                                        </select>
                                                        <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                                            <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                            </svg>
                                                        </span>
                                                    </div>
                                                </div>
                                                
                                                <div>
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                        Color
                                                    </label>
                                                    <div className="relative z-20 bg-transparent">
                                                        <select defaultValue="" onChange={() => setIsOptionSelected(true)} className={`dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 transition-colors ${isOptionSelected ? 'text-gray-800 dark:text-white/90' : 'text-gray-400 dark:text-white/30'}`}>
                                                            <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                                Seleccione color
                                                            </option>
                                                            <option value="Morado" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                                Morado
                                                            </option>
                                                            <option value="Blanco" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                                Blanco
                                                            </option>
                                                            <option value="Verde" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                                Verde
                                                            </option>
                                                            <option value="Azul" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                                Azul
                                                            </option>
                                                            <option value="Rosado" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                                Rosado
                                                            </option>
                                                        </select>
                                                        <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                                            <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                            </svg>
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="col-span-full">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                        Descripción
                                                    </label>
                                                    <textarea placeholder="Descripción breve del articulo (opcional)" rows={6} className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"></textarea>
                                                </div>

                                                <button className="col-span-full bg-brand-500 hover:bg-brand-600 h-10 w-full rounded-lg text-sm font-medium text-white">
                                                    Editar
                                                </button>
                                            </div>
                                        </form>                            
                                    </div>
                                )}
                            </div>
                        </div>

                        
                    </div>

                    <div className="p-5 xl:p-8"> 
                        <div className="mb-9 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <span className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Categoria: Toldillos
                                </span>

                                <h5 className="mb-2 text-base font-semibold text-gray-800 dark:text-white/90"> 
                                    Hamaca MG 
                                </h5>

                                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                                    Toldillo para hamaca de cualquier tamaño, <br /> 
                                    ultra fresco y resistente.
                                </p>

                                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Agregado el:
                                </span>

                                <span className="block text-sm text-gray-500 dark:text-gray-400">
                                    11 Marzo, 2026
                                </span>
                            </div>

                            <div className="h-px w-full bg-gray-200 sm:h-[158px] sm:w-px dark:bg-gray-800"></div>

                             <div className="sm:text-right"> 
                                {/*<span className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                To
                                </span>

                                <h5 className="mb-2 text-base font-semibold text-gray-800 dark:text-white/90">
                                Albert Ward
                                </h5>

                                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                                355, Shobe Lane <br />
                                Colorado, Fort Collins - 80543
                                </p>*/}
                                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Colores Disponibles:
                                </span>

                                <span className="block text-sm text-gray-500 dark:text-gray-400">
                                Verde, Azul, Rosado, Blanco
                                </span>

                                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Disponible en:
                                </span>

                                <span className="block text-sm text-gray-500 dark:text-gray-400">
                                Mosquitero, Marquesa
                                </span>
                            </div>
                        </div>

                        {/* inicio de tabla de detalles de producto */}
                        <div>
                            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
                                <table className="min-w-full text-left text-gray-700 dark:text-gray-400">
                                    <thead className="bg-gray-50 dark:bg-gray-900">
                                        <tr className="border-b border-gray-100 dark:border-gray-800">
                                            <th className="px-5 py-3 text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                                                ID
                                            </th>
                                            <th className="px-5 py-3 text-center text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                                                Nombre Producto
                                            </th>
                                            <th className="px-5 py-3 text-center text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                                                Categoria
                                            </th>
                                            <th className="px-5 py-3 text-center text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                                                Tela Gastada por Unidad
                                            </th>
                                            <th className="px-5 py-3 text-center text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                                                Costo Fab. Unidad
                                            </th>
                                            <th className="px-5 py-3 text-right text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                                                Precio Venta Unidad
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="px-5 py-3 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                COP-001
                                            </td>
                                            <td className="px-5 py-3 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                Copa 1.60 metros
                                            </td>
                                            <td className="px-5 py-3 text-center text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                Toldillos
                                            </td> 
                                            <td className="px-5 py-3 text-center text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                10 metros
                                            </td>                                                                                      
                                            <td className="px-5 py-3 text-right text-sm text-gray-500 dark:text-gray-400">
                                                $25.000
                                            </td>
                                            <td className="px-5 py-3 text-right text-sm text-gray-500 dark:text-gray-400">
                                                $50.000
                                            </td>
                                        </tr>                                        
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* /* Tabla final del Movimiento Individual */}

                        <div className="my-6 flex justify-end border-b border-gray-100 pb-6 text-right dark:border-gray-800"> 
                            <div className="w-[220px]">
                                <ul className="space-y-2">
                                    {/* <li className="flex items-center justify-between"> 
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            Costo Elaboración
                                        </span>
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-400">$380,000</span>
                                    </li>*/}
                                    <li className="flex items-center justify-between">
                                        <span className="font-medium text-gray-700 dark:text-gray-400">
                                            Colores Disponibles 
                                        </span>
                                        <span className="text-lg font-semibold text-gray-800 dark:text-white/90">5</span>
                                    </li>
                                    <li className="flex items-center justify-between">
                                        <span className="font-medium text-gray-700 dark:text-gray-400">
                                            Unidades Disponibles 
                                        </span>
                                        <span className="text-lg font-semibold text-gray-800 dark:text-white/90">25</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            {/* <button class="shadow-theme-xs flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                                Proceed to payment
                            </button> */}

                            <button className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white"> 
                                <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.99578 4.08398C6.58156 4.08398 6.24578 4.41977 6.24578 4.83398V6.36733H13.7542V5.62451C13.7542 5.42154 13.672 5.22724 13.5262 5.08598L12.7107 4.29545C12.5707 4.15983 12.3835 4.08398 12.1887 4.08398H6.99578ZM15.2542 6.36902V5.62451C15.2542 5.01561 15.0074 4.43271 14.5702 4.00891L13.7547 3.21839C13.3349 2.81151 12.7733 2.58398 12.1887 2.58398H6.99578C5.75314 2.58398 4.74578 3.59134 4.74578 4.83398V6.36902C3.54391 6.41522 2.58374 7.40415 2.58374 8.61733V11.3827C2.58374 12.5959 3.54382 13.5848 4.74561 13.631V15.1665C4.74561 16.4091 5.75297 17.4165 6.99561 17.4165H13.0041C14.2467 17.4165 15.2541 16.4091 15.2541 15.1665V13.6311C16.456 13.585 17.4163 12.596 17.4163 11.3827V8.61733C17.4163 7.40414 16.4561 6.41521 15.2542 6.36902ZM4.74561 11.6217V12.1276C4.37292 12.084 4.08374 11.7671 4.08374 11.3827V8.61733C4.08374 8.20312 4.41953 7.86733 4.83374 7.86733H15.1663C15.5805 7.86733 15.9163 8.20312 15.9163 8.61733V11.3827C15.9163 11.7673 15.6269 12.0842 15.2541 12.1277V11.6217C15.2541 11.2075 14.9183 10.8717 14.5041 10.8717H5.49561C5.08139 10.8717 4.74561 11.2075 4.74561 11.6217ZM6.24561 12.3717V15.1665C6.24561 15.5807 6.58139 15.9165 6.99561 15.9165H13.0041C13.4183 15.9165 13.7541 15.5807 13.7541 15.1665V12.3717H6.24561Z" fill=""></path>
                                </svg>
                                Imprimir
                            </button>
                        </div> 
                    </div>
                </div>
            </div>

    );
}
