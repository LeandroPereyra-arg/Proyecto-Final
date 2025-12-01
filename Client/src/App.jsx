import React, { useState, useEffect } from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import axios from 'axios'
import Productos from './Components/Productos'
import Nosotros from './Components/Nosotros'
import Auth from './Components/Auth'
import Carrito from './Components/Carrito'
import Admin from './Components/Admin'
import './App.css'

function App() {
  const [usuario, setUsuario] = useState(null)
  const [mostrarAuth, setMostrarAuth] = useState(false)
  const [mostrarCarrito, setMostrarCarrito] = useState(false)
  const [mostrarAdmin, setMostrarAdmin] = useState(false)
  const [mostrarNosotros, setMostrarNosotros] = useState(false)
  const [carritoCount, setCarritoCount] = useState(0)

  useEffect(() => {
    // Verificar si hay un usuario logueado
    const token = localStorage.getItem('token')
    const usuarioGuardado = localStorage.getItem('usuario')
    
    if (token && usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado))
      fetchCarritoCount()
    }
  }, [])

  const handleLoginSuccess = (usuarioData) => {
    setUsuario(usuarioData)
    setMostrarAuth(false)
    fetchCarritoCount()
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setUsuario(null)
    setCarritoCount(0)
  }

  const handleActualizarCarrito = () => {
    fetchCarritoCount()
  }

  const fetchCarritoCount = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setCarritoCount(0)
        return
      }
      const response = await axios.get('http://localhost:5000/api/carrito', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const totalItems = response.data.carrito.reduce((sum, item) => sum + item.Cantidad, 0)
      setCarritoCount(totalItems)
    } catch (error) {
      setCarritoCount(0)
    }
  }

  // Manejar navegación por hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#nosotros') {
        setMostrarNosotros(true)
      } else if (hash === '#productos') {
        setMostrarNosotros(false)
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <div className="App">
      <Header 
        usuario={usuario}
        onLogout={handleLogout}
        onLogin={() => setMostrarAuth(true)}
        onMostrarCarrito={() => setMostrarCarrito(true)}
        onMostrarAdmin={() => setMostrarAdmin(true)}
        carritoCount={carritoCount}
      />
      
      <main className="main-content">
        {mostrarNosotros ? (
          <Nosotros />
        ) : (
          <Productos 
            usuario={usuario}
            onAgregarAlCarrito={handleActualizarCarrito}
          />
        )}
      </main>

      {mostrarAuth && (
        <Auth 
          onClose={() => setMostrarAuth(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {mostrarCarrito && usuario && (
        <Carrito 
          usuario={usuario}
          onClose={() => setMostrarCarrito(false)}
          onActualizarCarrito={handleActualizarCarrito}
        />
      )}

      {mostrarAdmin && usuario && (
        <Admin 
          usuario={usuario}
          onClose={() => setMostrarAdmin(false)}
        />
      )}

      <Footer />
    </div>
  )
}

export default App
