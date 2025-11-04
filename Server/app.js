const express = require('express');
const cors = require('cors');

const app = express()

require('dotenv').config()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cors())

// Importar routers
const AuthRouter = require('./src/Routers/Auth.Router')
const ProductosRouter = require('./src/Routers/Productos.Router')
const CarritoRouter = require('./src/Routers/Carrito.Router')
const AdminRouter = require('./src/Routers/Admin.Router')
const LoginRouter = require('./src/Routers/Login.Router')

// Usar routers
app.use('/api/auth', AuthRouter)
app.use('/api/productos', ProductosRouter)
app.use('/api/carrito', CarritoRouter)
app.use('/api/admin', AdminRouter)
app.use('/api', LoginRouter) // Mantener compatibilidad con rutas existentes

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ 
        mensaje: 'GameStore API - Tienda de Accesorios Gaming',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            productos: '/api/productos',
            carrito: '/api/carrito',
            admin: '/api/admin'
        }
    })
})

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
    console.log(`🎮 GameStore API - Tienda de Accesorios Gaming`)
})