import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { FaTrash, FaMinus, FaPlus, FaCreditCard, FaShoppingBag } from 'react-icons/fa'
import './Carrito.css'

const Carrito = ({ usuario, onClose, onActualizarCarrito }) => {
  const [carrito, setCarrito] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [mostrarCheckout, setMostrarCheckout] = useState(false)
  const [metodoPago, setMetodoPago] = useState('Credito')
  const [procesandoCompra, setProcesandoCompra] = useState(false)

  // Placeholder SVG data URL (fallback para cuando la imagen no carga)
  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%231a1a2e" width="80" height="80"/%3E%3Ctext x="50%25" y="50%25" font-size="10" fill="%2300d4ff" text-anchor="middle" dy=".3em"%3ENo img%3C/text%3E%3C/svg%3E'

  const normalizeImageUrl = (url) => {
    if (!url || typeof url !== 'string') return placeholderImage
    
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    if (url.startsWith('/')) return url
    if (url.includes('.') && !url.includes('/')) return `/img/${url}`
    
    return placeholderImage
  }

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
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al actualizar cantidad',
        confirmButtonColor: '#00d4ff'
      })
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
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al eliminar producto',
        confirmButtonColor: '#00d4ff'
      })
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
      
      const result = await Swal.fire({
        icon: 'success',
        title: '¡Compra realizada exitosamente!',
        html: `Pedido #<strong>${response.data.PedidoID}</strong>`,
        showCancelButton: true,
        confirmButtonText: 'Imprimir Factura',
        cancelButtonText: 'No, gracias',
        confirmButtonColor: '#00d4ff',
        cancelButtonColor: '#6c757d'
      })

      // Si el usuario quiere imprimir la factura
      if (result.isConfirmed) {
        imprimirFactura({
          items: response.data.Items,
          total: response.data.Total,
          metodoPago: response.data.MetodoPago,
          pedidoID: response.data.PedidoID,
          fecha: response.data.Fecha
        })
      }

      setMostrarCheckout(false)
      obtenerCarrito()
      onActualizarCarrito()
    } catch (error) {
      console.error('Error procesando compra:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error al procesar la compra',
        text: error.response?.data?.Error || 'Error al procesar la compra',
        confirmButtonColor: '#00d4ff'
      })
    } finally {
      setProcesandoCompra(false)
    }
  }

  const imprimirFactura = (data = {}) => {
    // data optional: { items, total, metodoPago, pedidoID, fecha }
    const usuarioNombre = usuario?.Nombre || usuario?.nombre || usuario?.email || 'Cliente'
    const items = data.items || carrito
    const fecha = data.fecha ? new Date(data.fecha).toLocaleString() : new Date().toLocaleString()
    const pedidoID = data.pedidoID || null
    const metodo = data.metodoPago || metodoPago
    const totalToShow = data.total || total

    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding:8px;border:1px solid #ddd">${item.Nombre}</td>
        <td style="padding:8px;border:1px solid #ddd;text-align:center">${item.Cantidad}</td>
        <td style="padding:8px;border:1px solid #ddd;text-align:right">$${Number(item.Precio).toFixed(2)}</td>
        <td style="padding:8px;border:1px solid #ddd;text-align:right">$${(Number(item.Precio) * item.Cantidad).toFixed(2)}</td>
      </tr>
    `).join('')

    const html = `
      <html>
        <head>
          <title>Factura - ${usuarioNombre}</title>
          <meta charset="utf-8" />
          <style>
            body { font-family: Arial, Helvetica, sans-serif; color: #222; padding: 20px }
            h1 { color: #0b3b5f }
            .header { display:flex; justify-content:space-between; align-items:center }
            .company { font-weight:700 }
            table { border-collapse: collapse; width:100%; margin-top:16px }
            th { background: #f4f4f4; padding:8px; border:1px solid #ddd }
            .info { margin-top:10px }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="company">GameStore - Tienda de Accesorios Gaming</div>
              <div>Factura para: ${usuarioNombre}</div>
              <div class="info">Fecha: ${fecha}</div>
              ${pedidoID ? `<div class="info">Pedido #: ${pedidoID}</div>` : ''}
              <div class="info">Método de Pago: ${metodo}</div>
            </div>
            <div>
              <strong>Total: $${totalToShow}</strong>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th style="text-align:center">Cant.</th>
                <th style="text-align:right">Precio</th>
                <th style="text-align:right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div style="margin-top:20px">Gracias por su compra.</div>
        </body>
      </html>
    `

    const w = window.open('', '_blank')
    if (!w) {
      Swal.fire({
        icon: 'warning',
        title: 'Ventana bloqueada',
        text: 'No fue posible abrir la ventana para imprimir. Verifique el bloqueador de ventanas emergentes.',
        confirmButtonColor: '#00d4ff'
      })
      return
    }
    w.document.write(html)
    w.document.close()
    w.focus()
    setTimeout(() => {
      w.print()
    }, 300)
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
                      src={normalizeImageUrl(item.Imagen)} 
                      alt={item.Nombre}
                      onError={(e) => {
                        e.target.src = placeholderImage
                      }}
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
              <div className="carrito-acciones">
                <button 
                  className="imprimir-btn"
                  onClick={imprimirFactura}
                >
                  🧾 Imprimir Factura
                </button>

                <button 
                  className="checkout-btn"
                  onClick={() => setMostrarCheckout(true)}
                >
                  <FaCreditCard />
                  Proceder al Pago
                </button>
              </div>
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
