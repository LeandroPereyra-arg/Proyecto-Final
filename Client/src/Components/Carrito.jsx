import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { FaTrash, FaMinus, FaPlus, FaCreditCard, FaShoppingBag } from 'react-icons/fa'
import './Carrito.css'

const Carrito = ({ usuario, onClose, onActualizarCarrito }) => {
  const [carrito, setCarrito] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [mostrarCheckout, setMostrarCheckout] = useState(false)
  const [metodoPago, setMetodoPago] = useState('Credito')
  const [procesandoCompra, setProcesandoCompra] = useState(false)

  useEffect(() => {
    if (usuario) {
      obtenerCarrito()
    }
  }, [usuario])

  const obtenerCarrito = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('http://localhost:5000/api/carrito', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setCarrito(response.data.carrito)
      setTotal(response.data.total)
    } catch (error) {
      console.error('Error obteniendo carrito:', error)
    } finally {
      setLoading(false)
    }
  }

  const actualizarCantidad = async (productoId, nuevaCantidad) => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('http://localhost:5000/api/carrito/actualizar', {
        ProductoID: productoId,
        Cantidad: nuevaCantidad
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      obtenerCarrito()
      onActualizarCarrito()
    } catch (error) {
      console.error('Error actualizando cantidad:', error)
      alert('Error al actualizar cantidad')
    }
  }

  const eliminarProducto = async (productoId) => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('http://localhost:5000/api/carrito/actualizar', {
        ProductoID: productoId,
        Cantidad: 0
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      obtenerCarrito()
      onActualizarCarrito()
    } catch (error) {
      console.error('Error eliminando producto:', error)
      alert('Error al eliminar producto')
    }
  }

  const procesarCompra = async () => {
    setProcesandoCompra(true)
    
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post('http://localhost:5000/api/carrito/comprar', {
        MetodoPago: metodoPago
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      alert(`¡Compra realizada exitosamente! Pedido #${response.data.PedidoID}`)
      setMostrarCheckout(false)
      obtenerCarrito()
      onActualizarCarrito()
    } catch (error) {
      console.error('Error procesando compra:', error)
      alert(error.response?.data?.Error || 'Error al procesar la compra')
    } finally {
      setProcesandoCompra(false)
    }
  }

  if (loading) {
    return (
      <div className="carrito-overlay">
        <div className="carrito-modal">
          <div className="loading">Cargando carrito...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="carrito-overlay">
      <div className="carrito-modal">
        <div className="carrito-header">
          <h2>🛒 Mi Carrito</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {carrito.length === 0 ? (
          <div className="carrito-vacio">
            <FaShoppingBag className="carrito-icon" />
            <h3>Tu carrito está vacío</h3>
            <p>Agrega algunos productos para comenzar</p>
            <button className="continuar-comprando" onClick={onClose}>
              Continuar Comprando
            </button>
          </div>
        ) : (
          <>
            <div className="carrito-items">
              {carrito.map(item => (
                <div key={item.ProductoID} className="carrito-item">
                  <div className="item-imagen">
                    <img 
                      src={item.Imagen || 'https://via.placeholder.com/80x80/1a1a2e/00d4ff?text=Gaming'} 
                      alt={item.Nombre}
                    />
                  </div>
                  
                  <div className="item-info">
                    <h4>{item.Nombre}</h4>
                    <p className="item-precio">${item.Precio}</p>
                  </div>
                  
                  <div className="item-cantidad">
                    <button 
                      onClick={() => actualizarCantidad(item.ProductoID, item.Cantidad - 1)}
                      disabled={item.Cantidad <= 1}
                    >
                      <FaMinus />
                    </button>
                    <span>{item.Cantidad}</span>
                    <button 
                      onClick={() => actualizarCantidad(item.ProductoID, item.Cantidad + 1)}
                      disabled={item.Cantidad >= item.Stock}
                    >
                      <FaPlus />
                    </button>
                  </div>
                  
                  <div className="item-total">
                    ${(item.Precio * item.Cantidad).toFixed(2)}
                  </div>
                  
                  <button 
                    className="eliminar-btn"
                    onClick={() => eliminarProducto(item.ProductoID)}
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>

            <div className="carrito-total">
              <div className="total-info">
                <h3>Total: ${total}</h3>
                <p>{carrito.reduce((sum, item) => sum + item.Cantidad, 0)} productos</p>
              </div>
              
              <button 
                className="checkout-btn"
                onClick={() => setMostrarCheckout(true)}
              >
                <FaCreditCard />
                Proceder al Pago
              </button>
            </div>

            {mostrarCheckout && (
              <div className="checkout-modal">
                <div className="checkout-content">
                  <h3>Finalizar Compra</h3>
                  
                  <div className="metodo-pago">
                    <label>Método de Pago:</label>
                    <select 
                      value={metodoPago} 
                      onChange={(e) => setMetodoPago(e.target.value)}
                    >
                      <option value="Credito">Tarjeta de Crédito</option>
                      <option value="Debito">Tarjeta de Débito</option>
                      <option value="Efectivo">Efectivo</option>
                    </select>
                  </div>
                  
                  <div className="resumen-compra">
                    <h4>Resumen de Compra:</h4>
                    {carrito.map(item => (
                      <div key={item.ProductoID} className="resumen-item">
                        <span>{item.Nombre} x{item.Cantidad}</span>
                        <span>${(item.Precio * item.Cantidad).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="resumen-total">
                      <strong>Total: ${total}</strong>
                    </div>
                  </div>
                  
                  <div className="checkout-actions">
                    <button 
                      className="cancelar-btn"
                      onClick={() => setMostrarCheckout(false)}
                    >
                      Cancelar
                    </button>
                    <button 
                      className="confirmar-btn"
                      onClick={procesarCompra}
                      disabled={procesandoCompra}
                    >
                      {procesandoCompra ? 'Procesando...' : 'Confirmar Compra'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Carrito
