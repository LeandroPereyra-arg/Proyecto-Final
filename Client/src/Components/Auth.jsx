import React, { useState } from 'react'
import axios from 'axios'
import { FaTimes, FaUser, FaLock, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import './Auth.css'

const Auth = ({ onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  // Estados para login
  const [loginData, setLoginData] = useState({
    Usuario: '',
    Contraseña: ''
  })
  
  // Estados para registro
  const [registroData, setRegistroData] = useState({
    Usuario: '',
    Contraseña: '',
    Nombre: '',
    Email: '',
    Telefono: '',
    Direccion: ''
  })

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', loginData)
      
      if (response.data.Token) {
        localStorage.setItem('token', response.data.Token)
        localStorage.setItem('usuario', JSON.stringify(response.data.Usuario))
        onLoginSuccess(response.data.Usuario)
        onClose()
      }
    } catch (error) {
      setError(error.response?.data?.Error || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  const handleRegistro = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', registroData)
      
      if (response.data.Mensaje) {
        alert('Usuario registrado exitosamente. Ahora puedes iniciar sesión.')
        setIsLogin(true)
        setRegistroData({
          Usuario: '',
          Contraseña: '',
          Nombre: '',
          Email: '',
          Telefono: '',
          Direccion: ''
        })
      }
    } catch (error) {
      setError(error.response?.data?.Error || 'Error al registrar usuario')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e, isLoginForm) => {
    const { name, value } = e.target
    
    if (isLoginForm) {
      setLoginData(prev => ({ ...prev, [name]: value }))
    } else {
      setRegistroData(prev => ({ ...prev, [name]: value }))
    }
  }

  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>
        
        <div className="auth-header">
          <h2>{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h2>
          <p>{isLogin ? 'Accede a tu cuenta' : 'Crea tu cuenta en GameStore'}</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="Usuario"
                placeholder="Usuario"
                value={loginData.Usuario}
                onChange={(e) => handleInputChange(e, true)}
                required
              />
            </div>
            
            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type="password"
                name="Contraseña"
                placeholder="Contraseña"
                value={loginData.Contraseña}
                onChange={(e) => handleInputChange(e, true)}
                required
              />
            </div>
            
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Iniciando...' : 'Iniciar Sesión'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegistro} className="auth-form">
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="Usuario"
                placeholder="Usuario"
                value={registroData.Usuario}
                onChange={(e) => handleInputChange(e, false)}
                required
              />
            </div>
            
            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type="password"
                name="Contraseña"
                placeholder="Contraseña"
                value={registroData.Contraseña}
                onChange={(e) => handleInputChange(e, false)}
                required
              />
            </div>
            
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="Nombre"
                placeholder="Nombre completo"
                value={registroData.Nombre}
                onChange={(e) => handleInputChange(e, false)}
                required
              />
            </div>
            
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="Email"
                placeholder="Email"
                value={registroData.Email}
                onChange={(e) => handleInputChange(e, false)}
                required
              />
            </div>
            
            <div className="input-group">
              <FaPhone className="input-icon" />
              <input
                type="tel"
                name="Telefono"
                placeholder="Teléfono"
                value={registroData.Telefono}
                onChange={(e) => handleInputChange(e, false)}
              />
            </div>
            
            <div className="input-group">
              <FaMapMarkerAlt className="input-icon" />
              <input
                type="text"
                name="Direccion"
                placeholder="Dirección"
                value={registroData.Direccion}
                onChange={(e) => handleInputChange(e, false)}
              />
            </div>
            
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Registrando...' : 'Registrarse'}
            </button>
          </form>
        )}

        <div className="auth-footer">
          <p>
            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
            <button 
              className="switch-btn" 
              onClick={() => {
                setIsLogin(!isLogin)
                setError('')
              }}
            >
              {isLogin ? 'Regístrate aquí' : 'Inicia sesión aquí'}
            </button>
          </p>
        </div>

        <div className="demo-credentials">
          <h4>Credenciales de prueba:</h4>
          <p><strong>SuperAdmin:</strong> superadmin / admin123</p>
          <p><strong>Usuario:</strong> Registra una nueva cuenta</p>
        </div>
      </div>
    </div>
  )
}

export default Auth
