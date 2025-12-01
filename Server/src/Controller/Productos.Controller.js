const db = require("../Database/db")

// Obtener todos los productos
const obtenerProductos = (req, res) => {
    const query = 'SELECT * FROM Productos WHERE Activo = 1 ORDER BY FechaCreacion DESC'
    
    db.all(query, [], (Error, productos) => {
        if (Error) {
            console.log('Error obteniendo productos:', Error)
            return res.status(500).json({ Error: 'Error al obtener productos' })
        }
        
        res.json({ productos })
    })
}

// Obtener producto por ID
const obtenerProductoPorId = (req, res) => {
    const { id } = req.params
    const query = 'SELECT * FROM Productos WHERE ID = ? AND Activo = 1'
    
    db.get(query, [id], (Error, producto) => {
        if (Error) {
            console.log('Error obteniendo producto:', Error)
            return res.status(500).json({ Error: 'Error al obtener producto' })
        }
        
        if (!producto) {
            return res.status(404).json({ Error: 'Producto no encontrado' })
        }
        
        res.json({ producto })
    })
}

// Crear producto (Admin/SuperAdmin)
const crearProducto = (req, res) => {
    const { Nombre, Descripcion, Precio, Stock, Categoria, Imagen } = req.body
    
    if (!Nombre || !Precio) {
        return res.status(400).json({ Error: 'Nombre y precio son obligatorios' })
    }
    
    const query = 'INSERT INTO Productos(Nombre, Descripcion, Precio, Stock, Categoria, Imagen) VALUES (?,?,?,?,?,?)'
    
    db.run(query, [Nombre, Descripcion, Precio, Stock || 0, Categoria, Imagen], function(Error) {
        if (Error) {
            console.log('Error creando producto:', Error)
            return res.status(500).json({ Error: 'Error al crear producto' })
        }
        
        res.status(201).json({
            Mensaje: 'Producto creado exitosamente',
            ID: this.lastID,
            Producto: { Nombre, Precio, Stock: Stock || 0 }
        })
    })
}

// Actualizar producto (Admin/SuperAdmin)
const actualizarProducto = (req, res) => {
    const { id } = req.params
    const { Nombre, Descripcion, Precio, Stock, Categoria, Imagen } = req.body
    
    const query = 'UPDATE Productos SET Nombre = ?, Descripcion = ?, Precio = ?, Stock = ?, Categoria = ?, Imagen = ? WHERE ID = ?'
    
    db.run(query, [Nombre, Descripcion, Precio, Stock, Categoria, Imagen, id], function(Error) {
        if (Error) {
            console.log('Error actualizando producto:', Error)
            return res.status(500).json({ Error: 'Error al actualizar producto' })
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ Error: 'Producto no encontrado' })
        }
        
        res.json({ Mensaje: 'Producto actualizado exitosamente' })
    })
}

// Eliminar producto (Admin/SuperAdmin)
const eliminarProducto = (req, res) => {
    const { id } = req.params
    
    const query = 'UPDATE Productos SET Activo = 0 WHERE ID = ?'
    
    db.run(query, [id], function(Error) {
        if (Error) {
            console.log('Error eliminando producto:', Error)
            return res.status(500).json({ Error: 'Error al eliminar producto' })
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ Error: 'Producto no encontrado' })
        }
        
        res.json({ Mensaje: 'Producto eliminado exitosamente' })
    })
}

// Actualizar stock (Admin/SuperAdmin)
const actualizarStock = (req, res) => {
    const { id } = req.params
    const { Stock } = req.body
    
    if (Stock < 0) {
        return res.status(400).json({ Error: 'El stock no puede ser negativo' })
    }
    
    const query = 'UPDATE Productos SET Stock = ? WHERE ID = ?'
    
    db.run(query, [Stock, id], function(Error) {
        if (Error) {
            console.log('Error actualizando stock:', Error)
            return res.status(500).json({ Error: 'Error al actualizar stock' })
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ Error: 'Producto no encontrado' })
        }
        
        res.json({ Mensaje: 'Stock actualizado exitosamente' })
    })
}

// Actualizar solo la imagen del producto (Admin/SuperAdmin)
const actualizarImagenProducto = (req, res) => {
    const { id } = req.params
    const { Imagen } = req.body

    if (!Imagen || typeof Imagen !== 'string') {
        return res.status(400).json({ Error: 'Imagen (URL) es obligatoria' })
    }

    const query = 'UPDATE Productos SET Imagen = ? WHERE ID = ?'

    db.run(query, [Imagen, id], function(Error) {
        if (Error) {
            console.log('Error actualizando imagen de producto:', Error)
            return res.status(500).json({ Error: 'Error al actualizar imagen' })
        }

        if (this.changes === 0) {
            return res.status(404).json({ Error: 'Producto no encontrado' })
        }

        res.json({ Mensaje: 'Imagen actualizada exitosamente' })
    })
}

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    actualizarStock,
    actualizarImagenProducto
}
