import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { FaShoppingCart, FaEye, FaStar, FaHeart } from 'react-icons/fa'
import './Productos.css'

const Productos = ({ usuario, onAgregarAlCarrito }) => {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')
  const [categorias, setCategorias] = useState(['Todas'])

  useEffect(() => {
    obtenerProductos()
  }, [])

  const obtenerProductos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/productos')
      setProductos(response.data.productos)
      
      // Extraer categorías únicas
      const cats = ['Todas', ...new Set(response.data.productos.map(p => p.Categoria).filter(Boolean))]
      setCategorias(cats)
    } catch (error) {
      console.error('Error obteniendo productos:', error)
    } finally {
      setLoading(false)
    }
  }

  const productosFiltrados = categoriaFiltro === 'Todas' 
    ? productos 
    : productos.filter(p => p.Categoria === categoriaFiltro)

  const handleAgregarAlCarrito = async (producto) => {
    if (!usuario) {
      alert('Debes iniciar sesión para agregar productos al carrito')
      return
    }

    try {
      const token = localStorage.getItem('token')
      await axios.post('http://localhost:5000/api/carrito/agregar', {
        ProductoID: producto.ID,
        Cantidad: 1
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      onAgregarAlCarrito()
      alert(`${producto.Nombre} agregado al carrito`)
    } catch (error) {
      console.error('Error agregando al carrito:', error)
      alert('Error al agregar al carrito')
    }
  }

  if (loading) {
    return (
      <div className="productos-loading">
        <div className="loading-spinner"></div>
        <p>Cargando productos...</p>
      </div>
    )
  }

  return (
    <section className="productos-section">
      <div className="productos-container">
        <div className="productos-header">
          <h2>🎮 Accesorios Gaming</h2>
          <p>Encuentra los mejores accesorios para tu setup gaming</p>
        </div>

        <div className="filtros">
          <div className="categoria-filtros">
            {categorias.map(categoria => (
              <button
                key={categoria}
                className={`filtro-btn ${categoriaFiltro === categoria ? 'active' : ''}`}
                onClick={() => setCategoriaFiltro(categoria)}
              >
                {categoria}
              </button>
            ))}
          </div>
        </div>

        <div className="productos-grid">
          {productosFiltrados.map(producto => (
            <div key={producto.ID} className="producto-card">
              <div className="producto-imagen">
                <img 
                  src={producto.Imagen || '/placeholder-gaming.jpg'} 
                  alt={producto.Nombre}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/1a1a2e/00d4ff?text=Gaming+Product'
                  }}
                />
                <div className="producto-overlay">
                  <button className="ver-btn">
                    <FaEye />
                  </button>
                </div>
                {producto.Stock === 0 && (
                  <div className="sin-stock">
                    <span>Sin Stock</span>
                  </div>
                )}
              </div>
              
              <div className="producto-info">
                <div className="producto-categoria">{producto.Categoria}</div>
                <h3 className="producto-nombre">{producto.Nombre}</h3>
                <p className="producto-descripcion">{producto.Descripcion}</p>
                
                <div className="producto-rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="star" />
                  ))}
                  <span className="rating-text">(4.8)</span>
                </div>
                
                <div className="producto-precio">
                  <span className="precio">${producto.Precio}</span>
                  <span className="stock">Stock: {producto.Stock}</span>
                </div>
                
                <button 
                  className={`agregar-carrito-btn ${producto.Stock === 0 ? 'disabled' : ''}`}
                  onClick={() => handleAgregarAlCarrito(producto)}
                  disabled={producto.Stock === 0}
                >
                  <FaShoppingCart />
                  {producto.Stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {productosFiltrados.length === 0 && (
          <div className="sin-productos">
            <p>No hay productos disponibles en esta categoría</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Productos
