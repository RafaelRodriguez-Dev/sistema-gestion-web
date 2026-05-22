import { useState, useEffect } from 'react';
import ModalBusquedayFiltro from '../components/common/BarraBusquedayFiltros';
import ModalPaginacion from '../components/common/Paginacion';
import PageMeta from '../components/common/PageMeta';
import ModalEditar from '../components/common/Editar';

import { CampoConfig } from '../components/common/Editar';

interface ProductoInventario {
    id_variante: number;
    nombre_producto: string;
    nombre_categoria: string;
    tipo: string;
    tipo_tela: string;
    color: string;
    stock_actual: number;
    precio_venta: number;
    valor_total: number;
}

const formatoMoneda = (valor: number) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
    }). format(valor);
}

export default function InventarioProductos() {

    // 1. ESTADOS DE DATOS (Lo que viene de la BD)
    const [productos, setProductos] = useState<ProductoInventario[]>([]);
    const [productosFiltrados, setProductosFiltrados] = useState<ProductoInventario[]>([]);
    const [productoSeleccionado, setProductoSeleccionado] = useState<ProductoInventario | null>(null);
    const [cargando, setCargando] = useState(true);

    // 2. ESTADOS DE INTERFAZ (Modales y Selección)
    const [sort, setSort] = useState({ key: 'name', asc: true });
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [showModifyProduct, setShowModifyProduct] = useState(false);//Logica de accion del boton editar producto para mostrar/ocultar formulario
    
    // 3. FUNCION PARA CARGAR DATOS DESDE LA API
    const cargarDatos = async() => {
        try {
            const token = localStorage.getItem('token');  //Se valida token o autorizacion de usuario

            const respuesta = await fetch('http://localhost:3000/inventario/variantes', {
                headers: {
                    'Authorization': `Bearer ${token}` // se envia clave para autorizacion del backend
                }
            });

            if (!respuesta.ok) throw new Error ("Error al obtener datos");

            const datos = await respuesta.json();
            setProductos(datos);
        } catch (error) {
            console.error("Error conectando a la API:", error); 
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    // 4. ELIMINAR PRODUCTOS DEL INVENTARIO
    const handleEliminar = async (id: number) => {
        //Alerta para confirmar eliminación
        if(!window.confirm("¿Está seguro de que desea eliminar este producto?")){
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const respuesta = await fetch(`http://localhost:3000/inventario/variantes/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (respuesta.ok) {
                cargarDatos();
            } else {
                alert('Error al intentar eliminar el producto');
            }
        } catch (error) {
            console.error('Error al eliminar el producto:', error);
        }
    };

    // 5. LÓGICA DE MENÚS DE ACCIÓN (Los 3 puntitos de la tabla)
    const handleToggleMenu = (id: number) => {
        setOpenMenuId((prevId) => (prevId === id ? null : id));
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            // Si el clic no es dentro delmenú, cerramos el menú abierto
            if (!target.closest('.action-menu-container')) {
                setOpenMenuId(null);
            }
            // Si el clic no es dentro del formulario de modificar, cerramos el menú abierto
            if (showModifyProduct && !target.closest('.modal-container') && !target.innerText.includes('Modificar')) {
                setShowModifyProduct(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [openMenuId, showModifyProduct]);
    
    // 6. LÓGICA DE ORDEN Y SELECCIÓN
    const sortBy = (key: string) => { 
        setSort(prev => ({ key: key, asc: prev.key === key ? !prev.asc : true }));
    };
        
    // 7. PAGINACION (Logica para paginación y parte final("mostrando 1 de 7 de 20 productos")
    const itemsPerPage = 7; 
    const [page, setPage] = useState(1);

    // Esto es lo que "alimenta" a la tabla
    const paginatedProducts = productosFiltrados.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
    );

    const camposInventario: CampoConfig[] = [
        { label: "Stock Actual", nombre: "stock_actual", tipo: "number" },
        { label: "Precio de Venta", nombre: "precio_venta", tipo: "number" }
    ];

  return (
    <>
        <PageMeta
            title="Inventario Productos | Decoraciones JG"
            description="Muestra la lista de los productos disponibles en inventario."
        />
        <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                        Lista de Productos Disponibles
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Cantidad y tipo de productos que tienes en este momento.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]">
                        Exportar
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M16.667 13.3333V15.4166C16.667 16.1069 16.1074 16.6666 15.417 16.6666H4.58295C3.89259 16.6666 3.33295 16.1069 3.33295 15.4166V13.3333M10.0013 13.3333L10.0013 3.33325M6.14547 9.47942L9.99951 13.331L13.8538 9.47942" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                    </button>
                </div>
            </div>
                    
            <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
                <ModalBusquedayFiltro 
                    datosOriginales={productos} 
                    onFiltrar={(resultado) => {
                        setProductosFiltrados(resultado);
                        setPage(1);
                    }} 
                />
            </div>
            {/*/ Seccion de Tabla */}            
            <div className="custom-scrollbar overflow-x-auto">
                <table className="w-full table-auto">
                    <thead>
                        <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                            
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('name')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Nombre Producto
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'name' && sort.asc ?"text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>
                                        <svg className={sort.key === 'name' && !sort.asc ?"text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('category')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Categoria
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'category' && sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>
                                        <svg className={sort.key === 'category' && !sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('category')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Tipo de Tela
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'category' && sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>
                                        <svg className={sort.key === 'category' && !sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('category')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Color
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'category' && sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>
                                        <svg className={sort.key === 'category' && !sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('brand')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Stock Actual (Und)
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'brand' && sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>

                                        <svg className={sort.key === 'brand' && !sort.asc ? "text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('price')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Valor Unidad
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'price' && sort.asc ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300'} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>
                                        <svg className={sort.key === 'price' && !sort.asc ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300 dark:text-gray-400/50'} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('price')}>
                                <div className="flex items-center gap-3">
                                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                        Valor Total
                                    </p>
                                    <span className="flex flex-col gap-0.5">
                                        <svg className={sort.key === 'price' && sort.asc ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300'} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                        </svg>
                                        <svg className={sort.key === 'price' && !sort.asc ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300 dark:text-gray-400/50'} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </th>
                            <th className="px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400"> 
                                <div className="relative">
                                    <span className="sr-only">Action</span>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
                        {paginatedProducts.map((producto) => (
                            <tr key={producto.id_variante} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
                                
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-400">{producto.nombre_producto}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{producto.nombre_categoria}</p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{producto.tipo_tela}</p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{producto.color}</p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{producto.stock_actual}</p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{formatoMoneda(producto.precio_venta)}</p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{formatoMoneda(producto.valor_total)}</p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap"> 
                                    <div  className="relative flex justify-center action-menu-container">
                                        <button onClick={() => handleToggleMenu(producto.id_variante)} className="text-gray-500 dark:text-gray-400">
                                            <svg className="fill-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M5.99902 10.245C6.96552 10.245 7.74902 11.0285 7.74902 11.995V12.005C7.74902 12.9715 6.96552 13.755 5.99902 13.755C5.03253 13.755 4.24902 12.9715 4.24902 12.005V11.995C4.24902 11.0285 5.03253 10.245 5.99902 10.245ZM17.999 10.245C18.9655 10.245 19.749 11.0285 19.749 11.995V12.005C19.749 12.9715 18.9655 13.755 17.999 13.755C17.0325 13.755 16.249 12.9715 16.249 12.005V11.995C16.249 11.0285 17.0325 10.245 17.999 10.245ZM11.999 10.245C12.9655 10.245 13.749 11.0285 13.749 11.995V12.005C13.749 12.9715 12.9655 13.755 11.999 13.755C11.0325 13.755 10.249 12.9715 10.249 12.005V11.995C10.249 11.0285 11.0325 10.245 11.999 10.245Z" fill="currentColor"></path>
                                            </svg>
                                        </button>
                                        {openMenuId === producto.id_variante &&(
                                            <div className="shadow-theme-lg dark:bg-gray-dark absolute w-35 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 dark:border-gray-800 z-50 right-0.5 -mt-8" x-ref="dropdown">
                                                <button onClick={() => { setProductoSeleccionado(producto); setShowModifyProduct(!showModifyProduct)}} type='button' className="text-theme-xs block w-full rounded-lg px-3 py-2 text-center font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                                    Modificar
                                                </button>
                                                <button onClick={() => handleEliminar(producto.id_variante)} className="text-theme-xs w-full rounded-lg px-3 py-2 text-center font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                                    Eliminar
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {showModifyProduct && productoSeleccionado &&(
                                        <ModalEditar
                                            titulo="Editar Inventario"
                                            endpoint="inventario/variantes"
                                            datosIniciales={productoSeleccionado}
                                            idKey='id_variante'
                                            campos={camposInventario}
                                            onClose={() => {
                                                setShowModifyProduct(false);
                                                setOpenMenuId(null);
                                            }} 
                                            onSuccess={() => {
                                                cargarDatos(); 
                                                setShowModifyProduct(false);
                                                setOpenMenuId(null);
                                            }}
                                        />
                                    )}
                                </td>
                            </tr>   
                        ))}
                    </tbody>
                </table>
            </div>

            <ModalPaginacion 
                paginaActual={page} 
                totalItems={productosFiltrados.length} 
                itemsPorPagina={itemsPerPage} 
                onPaginaChange={(n) => setPage(n)} 
            /> 

        </div>
    </>
  );
}
    