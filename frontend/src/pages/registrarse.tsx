import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registrarUsuario } from '../services/authService';



function Registrarse() {
  //Capturar informcaión del formulario
  const [formData, setFormData] = useState({
    nombre_usuario: '',
    nombre_completo: '',
    email: '',
    password: '',
    rol: 'Administrador' // Valor por defecto
  });
  
  const navigate = useNavigate();

  //manejo de los cambios en los inputs
  const handleChange = (e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
  }; ;

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault();
    try {
      await registrarUsuario(formData);
      alert('Usuario creado exitosamente. Ahora puedes iniciar sesión.');
      navigate('/');
    } catch (error: any) {
      alert(error.message || 'Error al registrar usuario');
    }
  };
  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center">
      
      {/* Login Contenedor  */}
      <div className='bg-gray-100 flex rounded-2xl shadow-lg max-w-3xl p-5 items-center'>

        {/* Formulario */}
        <div className='md:w-1/2 px-16'>
          <h2 className='font-bold text-2xl text-[#002D74]'>Registrate</h2>
                    
          <form className='flex flex-col gap-4' action="" onSubmit={handleSubmit}>
            <input className='p-2 mt-8 rounded-2xl border'
                   type="text"
                   name="nombre_usuario"
                   placeholder="Nombre de usuario"
                   onChange={handleChange}
                   required>
            </input>

            <input className='p-2 rounded-2xl border'
                   type="text"
                   name="nombre_completo"
                   placeholder="Nombre completo"
                   onChange={handleChange}
                   required>
            </input>
            
            <input className='p-2 rounded-2xl border'
                   type="email"
                   name="email"
                   placeholder="Correo electrónico"
                   onChange={handleChange}
                   required>
            </input>

            <input className='p-2 rounded-2xl border'
                   type="password"
                   name="password"
                   placeholder="Contraseña"
                   onChange={handleChange}
                   required>
            </input>

            <button className='rounded-xl bg-[#002D74] py-2 text-white hover:scale-105 duration-300'>Registrarse</button>
          </form>

          <p className='border-b py-5 border-gray-400'></p>

          <div className='mt-3 text-xs flex justify-between items-center '>
            <p>¿Ya tienes cuenta?</p>
            <Link to='/' className='py-2 px-5 bg-white border rounded-xl hover:scale-105 duration-300'>Inicia Sesión</Link>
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

export default Registrarse
