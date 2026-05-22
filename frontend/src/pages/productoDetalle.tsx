import { useParams } from "react-router-dom";
import { useState, useRef, useEffect, useMemo } from 'react';
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";
import ModalEditar from "../components/common/Editar";

import { CampoConfig } from '../components/common/Editar';

// Informacion producto
interface ProductoDetalle {
    id: number;
    nombre: string;
    categoria: string;
    id_categoria: number;
    consumo_tela: number;
    costo_mano_obra: number;
    precio_venta_unidad: number;
    descripcion: string;
    fecha_creacion: string;
}

interface Variante {
    color: string;
    tela: string;
    stock_metros: number;
    precio_venta: number;
}

//Datos del formulario de editar plantilla
    const camposPlantilla: CampoConfig[] = [
            { label: "Nombre producto", nombre: "nombre", tipo: "text" },
            { label: "Categoría", nombre: "id_categoria", tipo: "select" },
            { label: "Tela por unidad", nombre: "consumo_tela", tipo: "number" },
            { label: "Costo fabricación", nombre: "costo_mano_obra", tipo: "number" },
            { label: "Descripción", nombre: "descripcion", tipo: "textarea" }
        ];

export default function ProductoDetalle() {

    //**ESTADOS***
        
    //Logica de accion del boton editar producto para mostrar/ocultar formulario
    const [showModifyProduct, setShowModifyProduct] = useState(false);
    
    // Mostrar informacion de productos en la tabla principal
    const { id } = useParams(); //Toma id de la url
    console.log("ID capturado de la URL:", id);
    const [producto, setProducto] = useState<ProductoDetalle | null>(null);
    const [cargando, setCargando] = useState(true);
    const [variantes, setVariantes] = useState<Variante[]>([]);

    const cargadoRef = useRef<string | null>(null); 

    const cargarTodo = async () => {
        try {
            const token = localStorage.getItem('token');
            const [resP, resV] = await Promise.all([
                fetch(`http://localhost:3000/productos/${id}`, { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch(`http://localhost:3000/productos/variantes/${id}`, { headers: { 'Authorization': `Bearer ${token}` } })
            ]);

            const datosP = await resP.json();
            const datosV = await resV.json();

            // Seteamos los datos
            setProducto(Array.isArray(datosP) ? datosP[0] : datosP);
            setVariantes(Array.isArray(datosV) ? datosV : []);
            
            // MARCAMOS COMO CARGADO ANTES DE QUITAR EL LOADING
            cargadoRef.current = id || null; 
            setCargando(false);

        } catch (error) {
            console.error("Error en la carga:", error);
            setCargando(false);
        }
    };

    useEffect(() => {
        if (id && cargadoRef.current !== id) {
            cargarTodo();
        }
    }, [id]); 

    // Obtenemos listas únicas de colores y telas 
    const coloresUnicos = Array.isArray(variantes) 
        ? Array.from(new Set(variantes.map(v => v.color))).filter(c => c).join(", ") 
        : "";

    // 3. Stock Total (Suma de todos los metros)
    const stockTotal = Array.isArray(variantes)
        ? variantes.reduce((acc, v) => acc + (Number(v.stock_metros) || 0), 0)
        : 0;

    const telasUnicas = Array.isArray(variantes) 
         ? Array.from(new Set(variantes.map(v => v.tela))).filter(c => c).join(", ") 
         : "";


    // Obtenemos los tipos de tela únicos para generar una tabla por cada una
    // const tiposDeTela = Array.from(new Set(variantes.map(v => v.tela)));

    // LÓGICA PARA GENERAR LAS TARJETAS 
    const tarjetasTelas = useMemo(() => {
        // Si variantes aún no carga o está vacío, devolvemos array vacío
        if (!variantes || variantes.length === 0) return [];

        console.log("Procesando tarjetas con:", variantes);

        const agrupado = variantes.reduce((acc: any, curr: any) => {
            // Forzamos conversión a número y validamos
            const stock = parseFloat(curr.stock_actual);
            
            if (!isNaN(stock)) {
                const nombreTela = curr.tela || "General";
                const nombreColor = curr.color || "Único";

                if (!acc[nombreTela]) {
                    acc[nombreTela] = { 
                        nombreTela: nombreTela, 
                        colores: {} 
                    };
                }
                acc[nombreTela].colores[nombreColor] = stock;
            }
            return acc;
        }, {});

        return Object.values(agrupado);
    }, [variantes]); // Solo se recalcula cuando 'variantes' cambia

    if (cargando) return <div className="p-10 text-center">Cargando información...</div>;
    if (!producto) return <div className="p-10 text-center">No se encontro el producto</div>;


    return (
        <div>
            <PageMeta
                title={`Detalle - ${producto.nombre}`}
                description="Detalle del Poducto."
            />
            <PageBreadcrumb pageTitle="Detalles" />
                <div className="w-full rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                    <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                        <h3 className="text-theme-xl font-medium text-gray-800 dark:text-white/90">
                            Detalle Producto
                        </h3>

                        <div className="flex items-center gap-6">
                            <h4 className="text-base font-medium text-gray-700 dark:text-gray-400">
                                ID : {producto.id} 
                            </h4>

                            <div className='relative'>
                                <button onClick={() => setShowModifyProduct(!showModifyProduct)} type='button' className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white transition">
                                    Editar Producto
                                </button>
                                {showModifyProduct && (
                                    <ModalEditar
                                        titulo="Editar Plantilla Producto"
                                            endpoint="productos"
                                            datosIniciales={producto}
                                            idKey='id'
                                            optionsEndpoint="categorias"
                                            valoresExtra={{ unidad_medida: "Unidad", fabricable: 1, requiere_medidas: 0 }}
                                            campos={camposPlantilla}
                                            onClose={() => {
                                                setShowModifyProduct(false);                                                
                                            }} 
                                            onSuccess={() => {
                                                cargarTodo(); 
                                                setShowModifyProduct(false);
                                            }}
                                    />
                                )}
                            </div>
                        </div>

                        
                    </div>

                    <div className="p-5 xl:p-8"> 
                        <div className="mb-9 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <span className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Categoria: {producto.categoria}
                                </span>

                                <h5 className="mb-2 text-base font-semibold text-gray-800 dark:text-white/90"> 
                                    {producto.nombre} 
                                </h5>

                                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                                    {producto.descripcion || "No hay descripción disponible para este producto."} 
                                </p>

                                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Agregado el:
                                </span>

                                <span className="block text-sm text-gray-500 dark:text-gray-400">
                                    {producto.fecha_creacion ? new Date(producto.fecha_creacion).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }) : "Fecha no disponible"}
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
                                {coloresUnicos || "Sin stock"}
                                </span>

                                <span className="mt-2 mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Disponible en:
                                </span>

                                <span className="block text-sm text-gray-500 dark:text-gray-400">
                                {telasUnicas || "Sin stock"}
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
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="px-5 py-3 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                {producto.id}
                                            </td>
                                            <td className="px-5 py-3 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                {producto.nombre}   
                                            </td>
                                            <td className="px-5 py-3 text-center text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                {producto.categoria}
                                            </td> 
                                            <td className="px-5 py-3 text-center text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                {producto.consumo_tela} m
                                            </td>                                                                                      
                                            <td className="px-5 py-3 text-right text-sm text-gray-500 dark:text-gray-400">
                                                ${producto.costo_mano_obra?.toLocaleString('es-CO')}
                                            </td>
                                        </tr>                                                                                
                                    </tbody>
                                </table>
                                {/* <p className="p-4 text-center text-gray-500">No hay productos disponibles.</p> */}
                            </div>
                        </div>

                        {/* /* final de tabla principal producto detalle */}

                        {/* Contenedor dinámico de tarjetas */}
                        <div className="my-6 flex flex-wrap justify-center gap-6 border-b border-gray-100 pb-8 dark:border-gray-800">
                            {tarjetasTelas && tarjetasTelas.length > 0 ? (
                                tarjetasTelas.map((item: any, index: number) => (
                                    <div key={index} className="flex-1 min-w-[280px] max-w-[450px] flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-white/[0.03]">
                                        
                                        {/* Título de la tarjeta */}
                                        <h3 className="mb-4 text-center text-sm font-bold tracking-wide text-gray-700 dark:text-gray-400">
                                            Disponible en {item?.nombreTela || 'Sin Nombre'}
                                        </h3>

                                        <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
                                            <table className="min-w-full divide-x divide-gray-100 dark:divide-gray-800">
                                                <thead className="bg-gray-50/50 dark:bg-gray-900/50">
                                                    <tr className="border-b border-gray-100 dark:border-gray-800">
                                                        {item?.colores && Object.keys(item.colores).map((color) => (
                                                            <th key={color} className="px-4 py-2 text-center text-xs font-semibold text-gray-500 dark:text-gray-400">
                                                                {color}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-x divide-gray-100 dark:divide-gray-800">
                                                    <tr>
                                                        {item?.colores && Object.values(item.colores).map((cant: any, i: number) => (
                                                            <td key={i} className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">
                                                                {Number(cant).toFixed(0)}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                ))
                            ) : null}
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            {/* <button class="shadow-theme-xs flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                                Proceed to payment
                            </button> */}

                            <button className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white"> 
                                <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M6.99578 4.08398C6.58156 4.08398 6.24578 4.41977 6.24578 4.83398V6.36733H13.7542V5.62451C13.7542 5.42154 13.672 5.22724 13.5262 5.08598L12.7107 4.29545C12.5707 4.15983 12.3835 4.08398 12.1887 4.08398H6.99578ZM15.2542 6.36902V5.62451C15.2542 5.01561 15.0074 4.43271 14.5702 4.00891L13.7547 3.21839C13.3349 2.81151 12.7733 2.58398 12.1887 2.58398H6.99578C5.75314 2.58398 4.74578 3.59134 4.74578 4.83398V6.36902C3.54391 6.41522 2.58374 7.40415 2.58374 8.61733V11.3827C2.58374 12.5959 3.54382 13.5848 4.74561 13.631V15.1665C4.74561 16.4091 5.75297 17.4165 6.99561 17.4165H13.0041C14.2467 17.4165 15.2541 16.4091 15.2541 15.1665V13.6311C16.456 13.585 17.4163 12.596 17.4163 11.3827V8.61733C17.4163 7.40414 16.4561 6.41521 15.2542 6.36902ZM4.74561 11.6217V12.1276C4.37292 12.084 4.08374 11.7671 4.08374 11.3827V8.61733C4.08374 8.20312 4.41953 7.86733 4.83374 7.86733H15.1663C15.5805 7.86733 15.9163 8.20312 15.9163 8.61733V11.3827C15.9163 11.7673 15.6269 12.0842 15.2541 12.1277V11.6217C15.2541 11.2075 14.9183 10.8717 14.5041 10.8717H5.49561C5.08139 10.8717 4.74561 11.2075 4.74561 11.6217ZM6.24561 12.3717V15.1665C6.24561 15.5807 6.58139 15.9165 6.99561 15.9165H13.0041C13.4183 15.9165 13.7541 15.5807 13.7541 15.1665V12.3717H6.24561Z" fill=""></path>
                                </svg>
                                Imprimir
                            </button>
                        </div> 
                    </div>
                </div>
            </div>

    );
}
