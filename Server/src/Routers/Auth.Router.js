const express = require('express')
const Router = express.Router()

const { Login, RegistroUsuario, verificarToken, verificarRol } = require('../Controller/Auth.Controller')

// Rutas públicas
Router.post('/login', Login)
Router.post('/register', RegistroUsuario)

module.exports = Router
