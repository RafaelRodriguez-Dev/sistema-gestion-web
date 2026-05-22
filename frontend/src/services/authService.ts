import axios from "axios";


const API_URL = 'http://localhost:3000/usuarios';

interface LoginCredenciales {
    identificador: string;
    password: string;
}

//PARA INICIAR SESIÓN
export const loginUser = async (credenciales: LoginCredenciales) => {
    try {
        const response = await axios.post(`${API_URL}/login`, {
            identificador: credenciales.identificador,
            password: credenciales.password
        });

        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }

        return response.data;
    } catch (error: any) {
        throw error.response ? error.response.data: new Error('Error de conexión');
    }
};

//PARA REGISTRARSE
export const registrarUsuario = async (userData: any) => {
    try {
        const response = await axios.post('http://localhost:3000/usuarios/registro', userData);
        return response.data;
    } catch(error: any) {
        console.log("Respuesta de error del backend:", error.response?.data);
        throw error.response ? error.response.data : new Error('Error al registrarse');
    }
};

