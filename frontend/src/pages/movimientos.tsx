import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';



interface Order {
  id: number;
  tipoTela: {
    name: string;
    role: string;
  };
  color: string;
  stockActual: number;
  valorInventario: number;
  budget: string;
  status: string;
}

// Define datos usados en la interfaz de la tabla
const tableData: Order[] = [
  {
    id: 1,
    tipoTela: {
      name: "Mosquitero",
      role: "Tela Economica",
    },
    color: "Azul",
    stockActual: 100,
    valorInventario: 350000,
    budget: "3.9K",
    status: "Active",
  },
  {
    id: 2,
    tipoTela: {
      name: "Marqueza",
      role: "Tela Promedio",
    },
    color: "Rosado",
    stockActual: 300,
    valorInventario: 1500000,
    budget: "3.9K",
    status: "Active",
  },
  {
    id: 3,
    tipoTela: {
      name: "Muselina",
      role: "Tela Premium",
    },
    color: "Verde",
    stockActual: 50,
    valorInventario: 250000,
    budget: "3.9K",
    status: "Active",
  },
  {
    id: 4,
    tipoTela: {
      name: "Kaiya George",
      role: "Project Manager",
    },
    color: "Technology",
    stockActual: 34,
    valorInventario: 120000,
    budget: "24.9K",
    status: "Pending",
  },
  {
    id: 5,
    tipoTela: {
      name: "Zain Geidt",
      role: "Content Writing",
    },
    color: "Technology",
    stockActual: 20,
    valorInventario: 80000,
    budget: "12.7K",
    status: "Active",
  },
];

export default function Movimientos() {

    //***ESTADOS****

    // Logica  para mostrar/ocultar el filtro
    const [selected, setSelectedItems, ] = useState<number[]>([]);
    const [sort, setSort] = useState({ key: 'name', asc: true });


    const handleSelectItem = (id : number) => {
        setSelectedItems((prev) => 
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };


     // Logica para mostrar/ocultar boton de accion en filas de tabla
     
    const handleToggleMenu = (id:number) => {
        setOpenMenuId((prevId) =>(prevId) === id ? null : id);
    };

     const [openMenuId, setOpenMenuId] = useState<number | null>(null);

     useEffect(() => {
        const handleClickOutside = (event : MouseEvent) => {
            const target = event.target as HTMLElement;
            if(!target.closest('.action-menu-container')) {
                setOpenMenuId(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
 
    const sortBy = (key: string) => { 
        setSort(prev => ({ key: key, asc: prev.key === key ? !prev.asc : true }));
    };
        
    const isAllSelected = () => {
        return tableData.length > 0 && selected.length === tableData.length;
    };
   
    const toggleAll = () => {
        if (isAllSelected()) {
            setSelectedItems([]);
        }else {
            setSelectedItems(tableData.map(item => item.id));
        }
    };

    const paginatedProducts = tableData;

     // Logica para paginación y parte final("mostrando 1 de 7 de 20 productos")
    const itemsPerPage = 7;
    const [currentPage] = useState(1);
    const totalPages = () => Math.ceil(tableData.length / itemsPerPage);

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, tableData.length);
    const totalItems = tableData.length;

    const [page, setPage] = useState(1);

    const prevPage = () => {
        if(page > 1) setPage(page - 1);
    };
    const goToPage = (n : number) =>{
        setPage (n);
    };
    const nextPage = () => {
        if(page < totalPages()) setPage(page + 1);
    };

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
            <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                    Movimientos
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Lista de tus movimientos más recientes
                </p>
            </div>
            <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:flex-auto">
                    <span className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                        <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M3.04199 9.37363C3.04199 5.87693 5.87735 3.04199 9.37533 3.04199C12.8733 3.04199 15.7087 5.87693 15.7087 9.37363C15.7087 12.8703 12.8733 15.7053 9.37533 15.7053C5.87735 15.7053 3.04199 12.8703 3.04199 9.37363ZM9.37533 1.54199C5.04926 1.54199 1.54199 5.04817 1.54199 9.37363C1.54199 13.6991 5.04926 17.2053 9.37533 17.2053C11.2676 17.2053 13.0032 16.5344 14.3572 15.4176L17.1773 18.238C17.4702 18.5309 17.945 18.5309 18.2379 18.238C18.5308 17.9451 18.5309 17.4703 18.238 17.1773L15.4182 14.3573C16.5367 13.0033 17.2087 11.2669 17.2087 9.37363C17.2087 5.04817 13.7014 1.54199 9.37533 1.54199Z"/> 
                        </svg>
                    </span>
                    <input type="text" placeholder="Buscar..." className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden sm:w-[300px] sm:min-w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"/>
                </div>

                <div className="hidden lg:block relative">
                    <select className="shadow-theme-xs bg-none appearance-none focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30">
                        <option>Ultimos 7 Dias</option>
                        <option>Ultimos 10 Dias</option>
                        <option>Ultimos 15 Dias</option>
                        <option>Ultimos 30 Dias</option>
                    </select>
                    <svg className="absolute text-gray-700 dark:text-gray-400 right-3 top-1/2 -translate-y-1/2 pointer-events-none" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.79175 8.02075L10.0001 13.2291L15.2084 8.02075" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                </div>

                <button className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]">
                    Exportar
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16.667 13.3333V15.4166C16.667 16.1069 16.1074 16.6666 15.417 16.6666H4.58295C3.89259 16.6666 3.33295 16.1069 3.33295 15.4166V13.3333M10.0013 13.3333L10.0013 3.33325M6.14547 9.47942L9.99951 13.331L13.8538 9.47942" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                </button>                
            </div>
        </div>
                
        {/*/ Seccion de Tabla */}            
        <div className="custom-scrollbar overflow-x-auto">
            <table className="w-full table-auto">
                <thead>
                    <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                        <th className="flex w-full items-center gap-3 px-5 py-4 text-left">
                            <div className="flex items-center gap-3">
                                <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                    ID
                                </p>
                                <span className="flex flex-col gap-0.5">
                                    <svg className={sort.key === 'ID' && sort.asc ?"text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                        <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                    </svg>
                                    <svg className={sort.key === 'ID' && !sort.asc ?"text-gray-500 dark:text-gray-400" : "text-gray-300 dark:text-gray-400/50"} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                        <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                    </svg>
                                </span>
                            </div>
                        </th>
                        <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400" onClick={() => sortBy('name')}>
                            <div className="flex items-center gap-3">
                                <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                                    Movimiento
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
                                    Concepto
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
                                    Categoria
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
                                    Valor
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
                                    Fecha
                                </p>
                                <span className="flex flex-col gap-0.5">
                                    <svg className={sort.key === 'date' && sort.asc ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300'} width="8" height="5" viewBox="0 0 8 5" fill="none">
                                        <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                    </svg>
                                    <svg className={sort.key === 'date' && !sort.asc ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300 dark:text-gray-400/50'} width="8" height="5" viewBox="0 0 8 5" fill="none">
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
                    {paginatedProducts.map((product) => (
                        <tr key={product.id} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
                            <td className="w-14 px-5 py-4 whitespace-nowrap">
                                <label className="cursor-pointer text-sm font-medium text-gray-700 select-none dark:text-gray-400">
                                    <input type="checkbox" className="sr-only" checked={selected.includes(product.id)} onChange={() => handleSelectItem(product.id)}/>
                                    <span className={`flex h-4 w-4 items-center justify-center rounded-sm border-[1.25px] ${selected.includes(product.id) ? 'border-brand-500 bg-brand-500' : 'bg-transparent border-gray-300 dark:border-gray-700'}`}>
                                        <span className={selected.includes(product.id) ? '' : 'opacity-0'}>
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.6666" strokeLinecap="round" strokeLinejoin="round"></path>
                                            </svg>
                                        </span>
                                    </span>
                                </label>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-400">{product.tipoTela.name}</span>
                                </div>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                                <p className="text-sm text-gray-500 dark:text-gray-400">{product.color}</p>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                                <p className="text-sm text-gray-500 dark:text-gray-400">{product.stockActual}</p>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                                <p className="text-sm text-gray-500 dark:text-gray-400">{product.valorInventario}</p>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                                <p className="text-sm text-gray-500 dark:text-gray-400">{product.valorInventario}</p>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                                <div  className="relative flex justify-center action-menu-container">
                                    <button onClick={() => handleToggleMenu(product.id)} className="text-gray-500 dark:text-gray-400">
                                        <svg className="fill-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M5.99902 10.245C6.96552 10.245 7.74902 11.0285 7.74902 11.995V12.005C7.74902 12.9715 6.96552 13.755 5.99902 13.755C5.03253 13.755 4.24902 12.9715 4.24902 12.005V11.995C4.24902 11.0285 5.03253 10.245 5.99902 10.245ZM17.999 10.245C18.9655 10.245 19.749 11.0285 19.749 11.995V12.005C19.749 12.9715 18.9655 13.755 17.999 13.755C17.0325 13.755 16.249 12.9715 16.249 12.005V11.995C16.249 11.0285 17.0325 10.245 17.999 10.245ZM11.999 10.245C12.9655 10.245 13.749 11.0285 13.749 11.995V12.005C13.749 12.9715 12.9655 13.755 11.999 13.755C11.0325 13.755 10.249 12.9715 10.249 12.005V11.995C10.249 11.0285 11.0325 10.245 11.999 10.245Z" fill="currentColor"></path>
                                        </svg>
                                    </button>
                                    {openMenuId === product.id &&(
                                        <div className="shadow-theme-lg dark:bg-gray-dark absolute w-40 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 dark:border-gray-800" x-ref="dropdown">
                                            <Link to="/movimientoDetalle" className="text-theme-xs flex w-full rounded-lg px-3 py-2 text-left font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                                Ver Mas
                                            </Link>
                                            <button className="text-theme-xs flex w-full rounded-lg px-3 py-2 text-left font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                                Eliminar
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </td>
                        </tr>   
                    ))}
                </tbody>
            </table>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-gray-200 px-5 py-4 sm:flex-row dark:border-gray-800">
            <div className="pb-3 sm:pb-0">
                <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                    Mostrando
                    <span className="text-gray-800 dark:text-white/90" > {startItem} </span>
                    a
                    <span className="text-gray-800 dark:text-white/90" > {endItem} </span>
                    de
                    <span className="text-gray-800 dark:text-white/90"> {totalItems} </span>
                </span>
            </div>
            <div className="flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:rounded-none sm:bg-transparent sm:p-0 dark:bg-gray-900 dark:sm:bg-transparent">
                <button onClick={prevPage} disabled={page === 1} className="shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    <span>
                        <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M2.58203 9.99868C2.58174 10.1909 2.6549 10.3833 2.80152 10.53L7.79818 15.5301C8.09097 15.8231 8.56584 15.8233 8.85883 15.5305C9.15183 15.2377 9.152 14.7629 8.85921 14.4699L5.13911 10.7472L16.6665 10.7472C17.0807 10.7472 17.4165 10.4114 17.4165 9.99715C17.4165 9.58294 17.0807 9.24715 16.6665 9.24715L5.14456 9.24715L8.85919 5.53016C9.15199 5.23717 9.15184 4.7623 8.85885 4.4695C8.56587 4.1767 8.09099 4.17685 7.79819 4.46984L2.84069 9.43049C2.68224 9.568 2.58203 9.77087 2.58203 9.99715C2.58203 9.99766 2.58203 9.99817 2.58203 9.99868Z"></path>
                        </svg>
                    </span>
                </button>
                
                <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
                    Page <span > {page} </span> of <span> {totalPages()}</span>
                </span>

                <ul className="hidden items-center gap-0.5 sm:flex">
                    {Array.from({ length: totalPages() }, (_,i) => i + 1).map((n) => (
                    <li key={n}>
                        <a href="#" onClick={(e) => {e.preventDefault(); goToPage(n);}} className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition ${page === n ? 'bg-brand-500 text-white' : 'text-gray-700 hover:bg-brand-500 hover:text-white dark:text-gray-400 dark:hover:text-white'}`}>
                            <span> {n} </span>
                        </a>
                    </li>
                    ))}
                </ul>

                <button onClick={nextPage} disabled={page === totalPages()} className="shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    <span>
                        <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M17.4165 9.9986C17.4168 10.1909 17.3437 10.3832 17.197 10.53L12.2004 15.5301C11.9076 15.8231 11.4327 15.8233 11.1397 15.5305C10.8467 15.2377 10.8465 14.7629 11.1393 14.4699L14.8594 10.7472L3.33203 10.7472C2.91782 10.7472 2.58203 10.4114 2.58203 9.99715C2.58203 9.58294 2.91782 9.24715 3.33203 9.24715L14.854 9.24715L11.1393 5.53016C10.8465 5.23717 10.8467 4.7623 11.1397 4.4695C11.4327 4.1767 11.9075 4.17685 12.2003 4.46984L17.1578 9.43049C17.3163 9.568 17.4165 9.77087 17.4165 9.99715C17.4165 9.99763 17.4165 9.99812 17.4165 9.9986Z"></path>
                        </svg>
                    </span>
                </button>
            </div>
        </div>
    </div>
  );
}
    