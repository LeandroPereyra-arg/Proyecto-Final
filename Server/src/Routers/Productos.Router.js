const express = require('express')
const Router = express.Router()

const { 
    obtenerProductos, 
    obtenerProductoPorId, 
    crearProducto, 
    actualizarProducto, 
    eliminarProducto, 
    actualizarStock 
} = require('../Controller/Productos.Controller')

const { verificarToken, verificarRol } = require('../Controller/Auth.Controller')

// Rutas públicas
// Cuando este router se monta en app.js en '/api/productos', usar rutas relativas aquí:
Router.get('/', obtenerProductos)
Router.get('/:id', obtenerProductoPorId)

// Rutas protegidas para Admin y SuperAdmin (montadas en /api/productos)
Router.post('/', verificarToken, verificarRol(['Admin', 'SuperAdmin']), crearProducto)
Router.put('/:id', verificarToken, verificarRol(['Admin', 'SuperAdmin']), actualizarProducto)
Router.delete('/:id', verificarToken, verificarRol(['Admin', 'SuperAdmin']), eliminarProducto)
Router.put('/:id/stock', verificarToken, verificarRol(['Admin', 'SuperAdmin']), actualizarStock)

module.exports = Router
