const db = require("../Database/db")

// Agregar producto al carrito
const agregarAlCarrito = (req, res) => {
    const { ProductoID, Cantidad } = req.body
    const UsuarioID = req.usuario.id
    
    if (!ProductoID || !Cantidad || Cantidad <= 0) {
        return res.status(400).json({ Error: 'ProductoID y cantidad son requeridos' })
    }
    
    // Verificar que el producto existe y tiene stock
    const queryProducto = 'SELECT * FROM Productos WHERE ID = ? AND Activo = 1'
    db.get(queryProducto, [ProductoID], (Error, producto) => {
        if (Error) {
            console.log('Error verificando producto:', Error)
            return res.status(500).json({ Error: 'Error en el servidor' })
        }
        
        if (!producto) {
            return res.status(404).json({ Error: 'Producto no encontrado' })
        }
        
        if (producto.Stock < Cantidad) {
            return res.status(400).json({ Error: 'Stock insuficiente' })
        }
        
        // Verificar si el producto ya está en el carrito
        const queryCarrito = 'SELECT * FROM Carrito WHERE UsuarioID = ? AND ProductoID = ?'
        db.get(queryCarrito, [UsuarioID, ProductoID], (Error, itemCarrito) => {
            if (Error) {
                console.log('Error verificando carrito:', Error)
                return res.status(500).json({ Error: 'Error en el servidor' })
            }
            
            if (itemCarrito) {
                // Actualizar cantidad existente
                const nuevaCantidad = itemCarrito.Cantidad + Cantidad
                if (producto.Stock < nuevaCantidad) {
                    return res.status(400).json({ Error: 'Stock insuficiente para la cantidad solicitada' })
                }
                
                const queryUpdate = 'UPDATE Carrito SET Cantidad = ? WHERE UsuarioID = ? AND ProductoID = ?'
                db.run(queryUpdate, [nuevaCantidad, UsuarioID, ProductoID], function(Error) {
                    if (Error) {
                        console.log('Error actualizando carrito:', Error)
                        return res.status(500).json({ Error: 'Error al actualizar carrito' })
                    }
                    
                    res.json({ Mensaje: 'Producto agregado al carrito exitosamente' })
                })
            } else {
                // Agregar nuevo item al carrito
                const queryInsert = 'INSERT INTO Carrito(UsuarioID, ProductoID, Cantidad) VALUES (?,?,?)'
                db.run(queryInsert, [UsuarioID, ProductoID, Cantidad], function(Error) {
                    if (Error) {
                        console.log('Error agregando al carrito:', Error)
                        return res.status(500).json({ Error: 'Error al agregar al carrito' })
                    }
                    
                    res.json({ Mensaje: 'Producto agregado al carrito exitosamente' })
                })
            }
        })
    })
}

// Obtener carrito del usuario
const obtenerCarrito = (req, res) => {
    const UsuarioID = req.usuario.id
    
    const query = `
        SELECT c.*, p.Nombre, p.Precio, p.Imagen, p.Stock 
        FROM Carrito c 
        JOIN Productos p ON c.ProductoID = p.ID 
        WHERE c.UsuarioID = ? AND p.Activo = 1
    `
    
    db.all(query, [UsuarioID], (Error, carrito) => {
        if (Error) {
            console.log('Error obteniendo carrito:', Error)
            return res.status(500).json({ Error: 'Error al obtener carrito' })
        }
        
        const total = carrito.reduce((sum, item) => sum + (item.Precio * item.Cantidad), 0)
        
        res.json({ 
            carrito,
            total: total.toFixed(2)
        })
    })
}

// Actualizar cantidad en carrito
const actualizarCantidadCarrito = (req, res) => {
    const { ProductoID, Cantidad } = req.body
    const UsuarioID = req.usuario.id
    
    if (!ProductoID || Cantidad < 0) {
        return res.status(400).json({ Error: 'ProductoID y cantidad válida son requeridos' })
    }
    
    if (Cantidad === 0) {
        // Eliminar del carrito
        const queryDelete = 'DELETE FROM Carrito WHERE UsuarioID = ? AND ProductoID = ?'
        db.run(queryDelete, [UsuarioID, ProductoID], function(Error) {
            if (Error) {
                console.log('Error eliminando del carrito:', Error)
                return res.status(500).json({ Error: 'Error al eliminar del carrito' })
            }
            
            res.json({ Mensaje: 'Producto eliminado del carrito' })
        })
    } else {
        // Verificar stock disponible
        const queryStock = 'SELECT Stock FROM Productos WHERE ID = ? AND Activo = 1'
        db.get(queryStock, [ProductoID], (Error, producto) => {
            if (Error) {
                console.log('Error verificando stock:', Error)
                return res.status(500).json({ Error: 'Error en el servidor' })
            }
            
            if (!producto) {
                return res.status(404).json({ Error: 'Producto no encontrado' })
            }
            
            if (producto.Stock < Cantidad) {
                return res.status(400).json({ Error: 'Stock insuficiente' })
            }
            
            // Actualizar cantidad
            const queryUpdate = 'UPDATE Carrito SET Cantidad = ? WHERE UsuarioID = ? AND ProductoID = ?'
            db.run(queryUpdate, [Cantidad, UsuarioID, ProductoID], function(Error) {
                if (Error) {
                    console.log('Error actualizando carrito:', Error)
                    return res.status(500).json({ Error: 'Error al actualizar carrito' })
                }
                
                if (this.changes === 0) {
                    return res.status(404).json({ Error: 'Producto no encontrado en el carrito' })
                }
                
                res.json({ Mensaje: 'Cantidad actualizada exitosamente' })
            })
        })
    }
}

// Procesar compra
const procesarCompra = (req, res) => {
    const { MetodoPago } = req.body
    const UsuarioID = req.usuario.id
    
    if (!MetodoPago || !['Credito', 'Debito', 'Efectivo'].includes(MetodoPago)) {
        return res.status(400).json({ Error: 'Método de pago válido es requerido' })
    }
    
    // Obtener carrito del usuario
    const queryCarrito = `
        SELECT c.*, p.Nombre, p.Precio, p.Stock 
        FROM Carrito c 
        JOIN Productos p ON c.ProductoID = p.ID 
        WHERE c.UsuarioID = ? AND p.Activo = 1
    `
    
    db.all(queryCarrito, [UsuarioID], (Error, carrito) => {
        if (Error) {
            console.log('Error obteniendo carrito:', Error)
            return res.status(500).json({ Error: 'Error en el servidor' })
        }
        
        if (carrito.length === 0) {
            return res.status(400).json({ Error: 'El carrito está vacío' })
        }
        
        // Verificar stock nuevamente
        for (let item of carrito) {
            if (item.Stock < item.Cantidad) {
                return res.status(400).json({ 
                    Error: `Stock insuficiente para ${item.Nombre}. Disponible: ${item.Stock}` 
                })
            }
        }
        
        // Calcular total
        const total = carrito.reduce((sum, item) => sum + (item.Precio * item.Cantidad), 0)
        
        // Crear pedido
        const queryPedido = 'INSERT INTO Pedidos(UsuarioID, Total, MetodoPago) VALUES (?,?,?)'
        db.run(queryPedido, [UsuarioID, total, MetodoPago], function(Error) {
            if (Error) {
                console.log('Error creando pedido:', Error)
                return res.status(500).json({ Error: 'Error al procesar compra' })
            }
            
            const PedidoID = this.lastID
            
            // Crear detalles del pedido y actualizar stock
            let detallesInsertados = 0
            let errores = []
            
            carrito.forEach((item, index) => {
                const queryDetalle = 'INSERT INTO DetallesPedido(PedidoID, ProductoID, Cantidad, Precio) VALUES (?,?,?,?)'
                db.run(queryDetalle, [PedidoID, item.ProductoID, item.Cantidad, item.Precio], function(Error) {
                    if (Error) {
                        console.log('Error creando detalle:', Error)
                        errores.push(`Error en ${item.Nombre}`)
                    }
                    
                    // Actualizar stock
                    const nuevoStock = item.Stock - item.Cantidad
                    const queryStock = 'UPDATE Productos SET Stock = ? WHERE ID = ?'
                    db.run(queryStock, [nuevoStock, item.ProductoID], (Error) => {
                        if (Error) {
                            console.log('Error actualizando stock:', Error)
                        }
                    })
                    
                    detallesInsertados++
                    if (detallesInsertados === carrito.length) {
                        if (errores.length > 0) {
                            return res.status(500).json({ Error: 'Error parcial en la compra', Detalles: errores })
                        }
                        
                        // Limpiar carrito
                        const queryLimpiarCarrito = 'DELETE FROM Carrito WHERE UsuarioID = ?'
                        db.run(queryLimpiarCarrito, [UsuarioID], (Error) => {
                            if (Error) {
                                console.log('Error limpiando carrito:', Error)
                            }

                            // Incluir items y fecha en la respuesta para permitir imprimir factura en el cliente
                            const fecha = new Date().toISOString()
                            res.json({
                                Mensaje: 'Compra procesada exitosamente',
                                PedidoID: PedidoID,
                                Total: total.toFixed(2),
                                MetodoPago: MetodoPago,
                                Fecha: fecha,
                                Items: carrito
                            })
                        })
                    }
                })
            })
        })
    })
}

module.exports = {
    agregarAlCarrito,
    obtenerCarrito,
    actualizarCantidadCarrito,
    procesarCompra
}
