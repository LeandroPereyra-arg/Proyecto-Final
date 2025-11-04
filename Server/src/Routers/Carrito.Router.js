const express = require('express')
const Router = express.Router()

const { 
    agregarAlCarrito, 
    obtenerCarrito, 
    actualizarCantidadCarrito, 
    procesarCompra 
} = require('../Controller/Carrito.Controller')

const { verificarToken, verificarRol } = require('../Controller/Auth.Controller')

// Todas las rutas requieren autenticación de usuario
Router.use(verificarToken)

// Rutas del carrito
Router.post('/carrito/agregar', agregarAlCarrito)
Router.get('/carrito', obtenerCarrito)
Router.put('/carrito/actualizar', actualizarCantidadCarrito)
Router.post('/carrito/comprar', procesarCompra)

module.exports = Router
