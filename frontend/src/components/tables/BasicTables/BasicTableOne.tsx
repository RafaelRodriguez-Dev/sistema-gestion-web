import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";

interface Order {
  id: number;
  tipoTela: {
    image: string;
    name: string;
    role: string;
  };
  color: string;
  stockActual: number;
  valorInventario: number;
  budget: string;
  status: string;
}

// Define the table data using the interface
const tableData: Order[] = [
  {
    id: 1,
    tipoTela: {
      image: "/images/user/user-17.jpg",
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
      image: "/images/user/user-17.jpg",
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
      image: "/images/user/user-17.jpg",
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
      image: "/images/user/user-18.jpg",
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
      image: "/images/user/user-17.jpg",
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

export default function BasicTableOne() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Tipo de Tela
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Color
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Stock Actual
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Valor Inventario
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Budget
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {tableData.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 overflow-hidden rounded-full">
                      <img
                        width={40}
                        height={40}
                        src={order.tipoTela.image}
                        alt={order.tipoTela.name}
                      />
                    </div>
                    <div>
                      <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {order.tipoTela.name}
                      </span>
                      <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                        {order.tipoTela.role}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  {order.color}
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <div className="flex -space-x-2">
                    {order.stockActual}
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <Badge
                    size="sm"
                    color={
                      order.status === "Active"
                        ? "success"
                        : order.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.budget}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
