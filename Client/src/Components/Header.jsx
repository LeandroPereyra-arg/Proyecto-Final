import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { FaShoppingCart, FaUser, FaSignInAlt, FaSignOutAlt, FaCog, FaGamepad } from 'react-icons/fa'
import './Header.css'

const Header = ({ usuario, onLogout, onLogin, onMostrarCarrito, onMostrarAdmin, carritoCount }) => {
  const [internalCount, setInternalCount] = useState(0)

  useEffect(() => {
    if (usuario) {
      const token = localStorage.getItem('token')
      axios.get('http://localhost:5000/api/carrito', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        const totalItems = response.data.carrito.reduce((sum, item) => sum + item.Cantidad, 0)
        setInternalCount(totalItems)
      })
      .catch(error => console.log('Error obteniendo carrito:', error))
    }
  }, [usuario])

  // Mantener sincronizado con el contador externo cuando cambie
  useEffect(() => {
    if (typeof carritoCount === 'number') {
      setInternalCount(carritoCount)
    }
  }, [carritoCount])

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <FaGamepad className="logo-icon" />
          <h1>GameStore</h1>
        </div>
        
        <nav className="nav">
          <a href="#productos" className="nav-link">Productos</a>
          <a href="#categorias" className="nav-link">Categorías</a>
          <a href="#ofertas" className="nav-link">Ofertas</a>
        </nav>

        <div className="header-actions">
          {usuario ? (
            <>
              <div className="user-info">
                <FaUser className="user-icon" />
                <span className="user-name">{usuario.Nombre}</span>
                <span className="user-role">{usuario.Rol}</span>
              </div>
              
              <button onClick={onMostrarCarrito} className="cart-link">
                <FaShoppingCart className="cart-icon" />
                {internalCount > 0 && <span className="cart-count">{internalCount}</span>}
              </button>
              
              {usuario.Rol === 'Admin' || usuario.Rol === 'SuperAdmin' ? (
                <button onClick={onMostrarAdmin} className="admin-link">
                  <FaCog className="admin-icon" />
                </button>
              ) : null}
              
              <button onClick={onLogout} className="logout-btn">
                <FaSignOutAlt />
                Salir
              </button>
            </>
          ) : (
            <button onClick={onLogin} className="login-btn">
              <FaSignInAlt />
              Iniciar Sesión
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
