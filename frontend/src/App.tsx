import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // El cerebro que creaste en el paso anterior
import { ProtectedRoute } from './components/security/protectedRoute';
import Login from './pages/login';
import Registrarse from './pages/registrarse';
import Dashboard from './pages/dashboard';
import InventarioTelas from './pages/inventarioTelas';
import InventarioProductos from './pages/inventarioProductos';
import Movimientos from './pages/movimientos';
import MovimientoDetalle from './pages/movimientoDetalle';
import CatalogoProductos from './pages/catalogoProductos';
import CatalogoTelas from './pages/catalogoTelas';
import ProductoDetalle from './pages/productoDetalle';
import TelaDetalle from './pages/telaDetalle';
import Reportes from './pages/reportes';
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
// import Images from "./pages/UiElements/Images";
// import Alerts from "./pages/UiElements/Alerts";
// import Badges from "./pages/UiElements/Badges";
// import Avatars from "./pages/UiElements/Avatars";
// import Buttons from "./pages/UiElements/Buttons";
// import LineChart from "./pages/Charts/LineChart";
// import BarChart from "./pages/Charts/BarChart";
// import Calendar from "./pages/Calendar";
// import BasicTables from "./pages/Tables/BasicTables";
// import FormElements from "./pages/Forms/FormElements";
// import Blank from "./pages/Blank";
// import Videos from './pages/UiElements/Videos';
// import UserProfiles from "./pages/UserProfiles";

function App() {
  return (
    // AuthProvider envuelve todo para que el token sea accesible en cualquier lado
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Rutas aqui son publicas */}
          <Route path="/" element={<Login />} /> //Ruta inicial: Login 
          <Route path="/registrarse" element={<Registrarse />} /> // Ruta para registro usuario nuevo

          {/* ***FILTRO SEGURIDAD (ProtetedRoute)*** */}
          <Route element={<ProtectedRoute />}>
            {/* Rutas en este espacio requieren autenticación */}
            <Route element={<AppLayout />}>  
              <Route path="/dashboard" element={<Dashboard />} /> //Ruta del panel: Dashboard
              <Route path="/inventario/telas" element={<InventarioTelas />} /> //Ruta de panel: Inventario telas
              <Route path="/inventario/productos" element={<InventarioProductos />} /> //Ruta de panel: Inventario productos(toldillos)
              <Route path="/movimientos" element={<Movimientos />} /> //Ruta de panel: Movimientos
              <Route path="/movimientoDetalle" element={<MovimientoDetalle />} /> //Ruta de panel: Movimiento individual
              <Route path="/catalogoProductos" element={<CatalogoProductos />} /> //Ruta de panel: Catalogo Productos
              <Route path="/catalogoTelas" element={<CatalogoTelas />} /> //Ruta de panel: Catalogo Telas
              <Route path="/productoDetalle/:id" element={<ProductoDetalle />} /> //Ruta de panel: Detalle Producto
              <Route path="/telaDetalle/:id" element={<TelaDetalle />} /> //Ruta de panel: Detalle Tela
              <Route path="/reportes" element={<Reportes />} /> //Ruta de panel: Reportes

              {/* Others Page */}
              {/* <Route path="/profile" element={<UserProfiles />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/blank" element={<Blank />} /> */}

              {/* Forms */}
              {/* <Route path="/form-elements" element={<FormElements />} /> */}

              {/* Tables */}
              {/* <Route path="/basic-tables" element={<BasicTables />} /> */}

              {/* Ui Elements */}
              {/* <Route path="/alerts" element={<Alerts />} />
              <Route path="/avatars" element={<Avatars />} />
              <Route path="/badge" element={<Badges />} />
              <Route path="/buttons" element={<Buttons />} />
              <Route path="/images" element={<Images />} />
              <Route path="/videos" element={<Videos />} /> */}

              {/* Charts */}
              {/* <Route path="/line-chart" element={<LineChart />} />
                <Route path="/bar-chart" element={<BarChart />} /> */}
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
