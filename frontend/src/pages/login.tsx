import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {loginUser} from '../services/authService';
import { AuthContext } from '../context/AuthContext';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth =useContext(AuthContext);
  const navigate = useNavigate();

  if (!auth) return null;
  const { setUser } = auth;

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault();

    const credenciales = { identificador: email, password: password };
    
    try {
      const res = await loginUser(credenciales);

      if (res && res.token){
        // Se guarda en contexto global
        setUser({ token: res.token });

        // Se guarda en el locaStorage para mostrar en dashboard
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));

        // Redirigir al Dashboard
        navigate('/dashboard');
      }
    } catch (error: any) {
      alert(error.message || 'Error al iniciar sesión');
      console.error(error);
    }
  };

  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center">
      
      {/* Login Contenedor  */}
      <div className='bg-gray-100 flex rounded-2xl shadow-lg max-w-3xl p-5 items-center'>

        {/* Formulario */}
        <div className='md:w-1/2 px-16'>
          <h2 className='font-bold text-2xl text-[#002D74]'>Login</h2>
          <p className='text-sm mt-4 text-[#002D74]'>Si ya eres usuario, inicia sesión aquí</p>
          
          <form className='flex flex-col gap-4' action="" onSubmit={handleSubmit}>
            <input className='p-2 mt-8 rounded-2xl border'
                   type="email"
                   name="email"
                   placeholder="Email"
                   value= {email}
                   onChange={(e) => setEmail(e.target.value)}
                   required>
            </input>

            <input className='p-2 rounded-2xl border'
                   type="password"
                   name="contraseña"
                   placeholder="Contraseña"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   required>
            </input>

            <button className='rounded-xl bg-[#002D74] py-2 text-white hover:scale-105 duration-300'>Ingresar</button>
          </form>

          <p className='mt-3 text-xs border-b py-6 border-gray-400'>¿Olvidaste tu contraseña?</p>

          <div className='mt-3 text-xs flex justify-between items-center '>
            <p>¿No estas registrado?</p>
            <Link to='/registrarse' className='py-2 px-5 bg-white border rounded-xl hover:scale-105 duration-300'>Registrate</Link>
          </div>


        </div>

        {/* Imagen */}
        <div className='md:block hidden w-1/2'>
          <img  className='rounded-2xl'
                src="./src/assets/galeria 5.jpg" alt="" />
        </div>
        
      </div>

    </section>
    
  )
}


