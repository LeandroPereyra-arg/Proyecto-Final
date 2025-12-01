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

// Rutas del carrito (se montan en /api/carrito desde app.js)
Router.post('/agregar', agregarAlCarrito)
Router.get('/', obtenerCarrito)
Router.put('/actualizar', actualizarCantidadCarrito)
Router.post('/comprar', procesarCompra)

module.exports = Router
