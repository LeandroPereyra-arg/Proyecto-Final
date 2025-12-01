import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { FaShoppingCart, FaStar } from 'react-icons/fa'
import './Productos.css'

const Productos = ({ usuario, onAgregarAlCarrito }) => {
  // Placeholder SVG data URL (fallback para cuando la imagen no carga)
  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%231a1a2e" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" font-size="18" fill="%2300d4ff" text-anchor="middle" dy=".3em"%3EImagen no disponible%3C/text%3E%3C/svg%3E'

  const normalizeImageUrl = (url) => {
    if (!url || typeof url !== 'string') return placeholderImage
    
    // Si ya tiene protocolo HTTP/HTTPS, devolverlo tal cual
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    
    // Si es una ruta absoluta (comienza con /), devolverla tal cual
    if (url.startsWith('/')) return url
    
    // Si es un nombre de archivo simple (ej: "teclado2.png"), convertir a ruta en /img/
    if (url.includes('.') && !url.includes('/')) return `/img/${url}`
    
    // Fallback para otros casos
    return placeholderImage
  }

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
      Swal.fire({
        icon: 'warning',
        title: 'Inicio de sesión requerido',
        text: 'Debes iniciar sesión para agregar productos al carrito',
        confirmButtonColor: '#00d4ff'
      })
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
      Swal.fire({
        icon: 'success',
        title: '¡Producto agregado!',
        text: `${producto.Nombre} agregado al carrito`,
        confirmButtonColor: '#00d4ff',
        timer: 2000,
        showConfirmButton: true
      })
    } catch (error) {
      console.error('Error agregando al carrito:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al agregar al carrito',
        confirmButtonColor: '#00d4ff'
      })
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
          <h2>Tu Mundo Geek</h2>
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
                  src={normalizeImageUrl(producto.Imagen)} 
                  alt={producto.Nombre}
                  onError={(e) => {
                    e.target.src = placeholderImage
                  }}
                />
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
