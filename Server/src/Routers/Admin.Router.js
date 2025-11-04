const express = require('express')
const Router = express.Router()

const { 
    obtenerUsuarios, 
    obtenerUsuarioPorId, 
    actualizarUsuario, 
    eliminarUsuario, 
    crearAdmin, 
    obtenerEstadisticas 
} = require('../Controller/Admin.Controller')

const { verificarToken, verificarRol } = require('../Controller/Auth.Controller')

// Todas las rutas requieren autenticación de SuperAdmin
Router.use(verificarToken)
Router.use(verificarRol(['SuperAdmin']))

// Rutas de administración
Router.get('/usuarios', obtenerUsuarios)
Router.get('/usuarios/:id', obtenerUsuarioPorId)
Router.put('/usuarios/:id', actualizarUsuario)
Router.delete('/usuarios/:id', eliminarUsuario)
Router.post('/admin/crear', crearAdmin)
Router.get('/estadisticas', obtenerEstadisticas)

module.exports = Router
