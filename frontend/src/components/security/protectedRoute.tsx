import { Navigate, Outlet } from "react-router";


export const ProtectedRoute = () => {
    const token =localStorage.getItem("token");

    //sin autenticacion se redirige al Login
    if(!token) {
        return <Navigate to="/" replace />;
    }

    //Si existe autenticacion se permite ver el contenido
    return <Outlet />;
}