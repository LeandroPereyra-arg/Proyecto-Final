import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { FaPlus, FaEdit, FaTrash, FaUsers, FaBox, FaChartBar } from 'react-icons/fa'
import './Admin.css'

const Admin = ({ usuario, onClose }) => {
  const [activeTab, setActiveTab] = useState('productos')
  const [productos, setProductos] = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [estadisticas, setEstadisticas] = useState({})
  const [loading, setLoading] = useState(false)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [productoEditando, setProductoEditando] = useState(null)

  // Estados para formulario de producto
  const [formProducto, setFormProducto] = useState({
    Nombre: '',
    Descripcion: '',
    Precio: '',
    Stock: '',
    Categoria: '',
    Imagen: ''
  })

  useEffect(() => {
    if (usuario && (usuario.Rol === 'Admin' || usuario.Rol === 'SuperAdmin')) {
      cargarDatos()
    }
  }, [usuario])

  const cargarDatos = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const headers = { Authorization: `Bearer ${token}` }

      // Cargar productos
      const productosRes = await axios.get('http://localhost:5000/api/productos', { headers })
      setProductos(productosRes.data.productos)

      // Si es SuperAdmin, cargar usuarios y estadísticas
      if (usuario.Rol === 'SuperAdmin') {
        const usuariosRes = await axios.get('http://localhost:5000/api/admin/usuarios', { headers })
        setUsuarios(usuariosRes.data.usuarios)

        const statsRes = await axios.get('http://localhost:5000/api/admin/estadisticas', { headers })
        setEstadisticas(statsRes.data.estadisticas)
      }
    } catch (error) {
      console.error('Error cargando datos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitProducto = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const headers = { Authorization: `Bearer ${token}` }

      if (productoEditando) {
        // Actualizar producto
        await axios.put(`http://localhost:5000/api/productos/${productoEditando.ID}`, formProducto, { headers })
        Swal.fire({
          icon: 'success',
          title: '¡Producto actualizado!',
          text: 'Producto actualizado exitosamente',
          confirmButtonColor: '#00d4ff'
        })
      } else {
        // Crear producto
        await axios.post('http://localhost:5000/api/productos', formProducto, { headers })
        Swal.fire({
          icon: 'success',
          title: '¡Producto creado!',
          text: 'Producto creado exitosamente',
          confirmButtonColor: '#00d4ff'
        })
      }

      setFormProducto({
        Nombre: '',
        Descripcion: '',
        Precio: '',
        Stock: '',
        Categoria: '',
        Imagen: ''
      })
      setProductoEditando(null)
      setMostrarFormulario(false)
      cargarDatos()
    } catch (error) {
      console.error('Error guardando producto:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al guardar producto',
        confirmButtonColor: '#00d4ff'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEliminarProducto = async (id) => {
    const result = await Swal.fire({
      icon: 'warning',
      title: '¿Estás seguro?',
      text: '¿Estás seguro de eliminar este producto?',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#00d4ff',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    })

    if (!result.isConfirmed) return

    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/api/productos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      Swal.fire({
        icon: 'success',
        title: '¡Producto eliminado!',
        text: 'Producto eliminado exitosamente',
        confirmButtonColor: '#00d4ff'
      })
      cargarDatos()
    } catch (error) {
      console.error('Error eliminando producto:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al eliminar producto',
        confirmButtonColor: '#00d4ff'
      })
    }
  }

  const handleEliminarUsuario = async (id) => {
    const result = await Swal.fire({
      icon: 'warning',
      title: '¿Estás seguro?',
      text: '¿Estás seguro de eliminar este usuario?',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#00d4ff',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    })

    if (!result.isConfirmed) return

    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/api/admin/usuarios/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      Swal.fire({
        icon: 'success',
        title: '¡Usuario eliminado!',
        text: 'Usuario eliminado exitosamente',
        confirmButtonColor: '#00d4ff'
      })
      cargarDatos()
    } catch (error) {
      console.error('Error eliminando usuario:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al eliminar usuario',
        confirmButtonColor: '#00d4ff'
      })
    }
  }

  const editarProducto = (producto) => {
    setProductoEditando(producto)
    setFormProducto({
      Nombre: producto.Nombre,
      Descripcion: producto.Descripcion,
      Precio: producto.Precio,
      Stock: producto.Stock,
      Categoria: producto.Categoria,
      Imagen: producto.Imagen
    })
    setMostrarFormulario(true)
  }

  if (loading && productos.length === 0) {
    return (
      <div className="admin-overlay">
        <div className="admin-modal">
          <div className="loading">Cargando panel de administración...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-overlay">
      <div className="admin-modal">
        <div className="admin-header">
          <h2>🛠️ Panel de Administración</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'productos' ? 'active' : ''}`}
            onClick={() => setActiveTab('productos')}
          >
            <FaBox />
            Productos
          </button>
          
          {usuario.Rol === 'SuperAdmin' && (
            <>
              <button 
                className={`tab-btn ${activeTab === 'usuarios' ? 'active' : ''}`}
                onClick={() => setActiveTab('usuarios')}
              >
                <FaUsers />
                Usuarios
              </button>
              <button 
                className={`tab-btn ${activeTab === 'estadisticas' ? 'active' : ''}`}
                onClick={() => setActiveTab('estadisticas')}
              >
                <FaChartBar />
                Estadísticas
              </button>
            </>
          )}
        </div>

        <div className="admin-content">
          {activeTab === 'productos' && (
            <div className="productos-admin">
              <div className="section-header">
                <h3>Gestión de Productos</h3>
                <button 
                  className="add-btn"
                  onClick={() => {
                    setProductoEditando(null)
                    setMostrarFormulario(true)
                  }}
                >
                  <FaPlus />
                  Agregar Producto
                </button>
              </div>

              {mostrarFormulario && (
                <form onSubmit={handleSubmitProducto} className="producto-form">
                  <h4>{productoEditando ? 'Editar Producto' : 'Nuevo Producto'}</h4>
                  
                  <div className="form-row">
                    <input
                      type="text"
                      placeholder="Nombre del producto"
                      value={formProducto.Nombre}
                      onChange={(e) => setFormProducto({...formProducto, Nombre: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Categoría"
                      value={formProducto.Categoria}
                      onChange={(e) => setFormProducto({...formProducto, Categoria: e.target.value})}
                      required
                    />
                  </div>
                  
                  <textarea
                    placeholder="Descripción"
                    value={formProducto.Descripcion}
                    onChange={(e) => setFormProducto({...formProducto, Descripcion: e.target.value})}
                    rows="3"
                  />
                  
                  <div className="form-row">
                    <input
                      type="number"
                      placeholder="Precio"
                      value={formProducto.Precio}
                      onChange={(e) => setFormProducto({...formProducto, Precio: e.target.value})}
                      required
                    />
                    <input
                      type="number"
                      placeholder="Stock"
                      value={formProducto.Stock}
                      onChange={(e) => setFormProducto({...formProducto, Stock: e.target.value})}
                      required
                    />
                  </div>
                  
                  <input
                    type="text"
                    placeholder="Ruta o URL de imagen (ej: /img/teclado1.webp)"
                    value={formProducto.Imagen}
                    onChange={(e) => setFormProducto({...formProducto, Imagen: e.target.value})}
                  />
                  
                  <div className="form-actions">
                    <button type="button" onClick={() => setMostrarFormulario(false)}>
                      Cancelar
                    </button>
                    <button type="submit" disabled={loading}>
                      {loading ? 'Guardando...' : (productoEditando ? 'Actualizar' : 'Crear')}
                    </button>
                  </div>
                </form>
              )}

              <div className="productos-list">
                {productos.map(producto => (
                  <div key={producto.ID} className="producto-item">
                    <div className="producto-info">
                      <h4>{producto.Nombre}</h4>
                      <p>{producto.Descripcion}</p>
                      <div className="producto-details">
                        <span>Precio: ${producto.Precio}</span>
                        <span>Stock: {producto.Stock}</span>
                        <span>Categoría: {producto.Categoria}</span>
                      </div>
                    </div>
                    <div className="producto-actions">
                      <button onClick={() => editarProducto(producto)}>
                        <FaEdit />
                      </button>
                      <button onClick={() => handleEliminarProducto(producto.ID)}>
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'usuarios' && usuario.Rol === 'SuperAdmin' && (
            <div className="usuarios-admin">
              <h3>Gestión de Usuarios</h3>
              <div className="usuarios-list">
                {usuarios.map(user => (
                  <div key={user.ID} className="usuario-item">
                    <div className="usuario-info">
                      <h4>{user.Nombre}</h4>
                      <p>Usuario: {user.Usuario}</p>
                      <p>Email: {user.Email}</p>
                      <span className={`rol-badge ${user.Rol.toLowerCase()}`}>
                        {user.Rol}
                      </span>
                    </div>
                    <div className="usuario-actions">
                      <button onClick={() => handleEliminarUsuario(user.ID)}>
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'estadisticas' && usuario.Rol === 'SuperAdmin' && (
            <div className="estadisticas-admin">
              <h3>Estadísticas del Sistema</h3>
              <div className="stats-grid">
                <div className="stat-card">
                  <h4>Total Productos</h4>
                  <p>{estadisticas.totalProductos || 0}</p>
                </div>
                <div className="stat-card">
                  <h4>Total Pedidos</h4>
                  <p>{estadisticas.totalPedidos || 0}</p>
                </div>
                <div className="stat-card">
                  <h4>Ingresos Totales</h4>
                  <p>${estadisticas.ingresosTotales || 0}</p>
                </div>
                <div className="stat-card">
                  <h4>Usuarios por Rol</h4>
                  {estadisticas.usuariosPorRol?.map(rol => (
                    <p key={rol.Rol}>{rol.Rol}: {rol.Cantidad}</p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin
