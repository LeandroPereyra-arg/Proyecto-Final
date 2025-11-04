const db = require("../Database/db")
const { EncriptarContraseña } = require("../Utils/Hash")

// Obtener todos los usuarios (SuperAdmin)
const obtenerUsuarios = (req, res) => {
    const query = 'SELECT ID, Usuario, Nombre, Email, Telefono, Direccion, Rol, FechaCreacion, Activo FROM Usuarios ORDER BY FechaCreacion DESC'
    
    db.all(query, [], (Error, usuarios) => {
        if (Error) {
            console.log('Error obteniendo usuarios:', Error)
            return res.status(500).json({ Error: 'Error al obtener usuarios' })
        }
        
        res.json({ usuarios })
    })
}

// Obtener usuario por ID
const obtenerUsuarioPorId = (req, res) => {
    const { id } = req.params
    const query = 'SELECT ID, Usuario, Nombre, Email, Telefono, Direccion, Rol, FechaCreacion, Activo FROM Usuarios WHERE ID = ?'
    
    db.get(query, [id], (Error, usuario) => {
        if (Error) {
            console.log('Error obteniendo usuario:', Error)
            return res.status(500).json({ Error: 'Error al obtener usuario' })
        }
        
        if (!usuario) {
            return res.status(404).json({ Error: 'Usuario no encontrado' })
        }
        
        res.json({ usuario })
    })
}

// Actualizar usuario (SuperAdmin puede actualizar cualquier usuario)
const actualizarUsuario = (req, res) => {
    const { id } = req.params
    const { Nombre, Email, Telefono, Direccion, Rol } = req.body
    
    // Verificar que el usuario existe
    const queryVerificar = 'SELECT * FROM Usuarios WHERE ID = ?'
    db.get(queryVerificar, [id], (Error, usuario) => {
        if (Error) {
            console.log('Error verificando usuario:', Error)
            return res.status(500).json({ Error: 'Error en el servidor' })
        }
        
        if (!usuario) {
            return res.status(404).json({ Error: 'Usuario no encontrado' })
        }
        
        // SuperAdmin no puede cambiar su propio rol
        if (req.usuario.id == id && Rol && Rol !== usuario.Rol) {
            return res.status(400).json({ Error: 'No puedes cambiar tu propio rol' })
        }
        
        const query = 'UPDATE Usuarios SET Nombre = ?, Email = ?, Telefono = ?, Direccion = ?, Rol = ? WHERE ID = ?'
        
        db.run(query, [Nombre, Email, Telefono, Direccion, Rol, id], function(Error) {
            if (Error) {
                console.log('Error actualizando usuario:', Error)
                return res.status(500).json({ Error: 'Error al actualizar usuario' })
            }
            
            res.json({ Mensaje: 'Usuario actualizado exitosamente' })
        })
    })
}

// Eliminar usuario (SuperAdmin)
const eliminarUsuario = (req, res) => {
    const { id } = req.params
    
    // No permitir eliminar al propio usuario
    if (req.usuario.id == id) {
        return res.status(400).json({ Error: 'No puedes eliminar tu propia cuenta' })
    }
    
    // Verificar que el usuario existe
    const queryVerificar = 'SELECT * FROM Usuarios WHERE ID = ?'
    db.get(queryVerificar, [id], (Error, usuario) => {
        if (Error) {
            console.log('Error verificando usuario:', Error)
            return res.status(500).json({ Error: 'Error en el servidor' })
        }
        
        if (!usuario) {
            return res.status(404).json({ Error: 'Usuario no encontrado' })
        }
        
        // Desactivar usuario en lugar de eliminarlo
        const query = 'UPDATE Usuarios SET Activo = 0 WHERE ID = ?'
        
        db.run(query, [id], function(Error) {
            if (Error) {
                console.log('Error eliminando usuario:', Error)
                return res.status(500).json({ Error: 'Error al eliminar usuario' })
            }
            
            res.json({ Mensaje: 'Usuario eliminado exitosamente' })
        })
    })
}

// Crear admin (SuperAdmin)
const crearAdmin = async (req, res) => {
    const { Usuario, Contraseña, Nombre, Email, Telefono, Direccion } = req.body
    
    if (!Usuario || !Contraseña || !Nombre || !Email) {
        return res.status(400).json({ Error: 'Campos obligatorios faltantes' })
    }
    
    try {
        // Verificar si el usuario ya existe
        const query = 'SELECT * FROM Usuarios WHERE Usuario = ? OR Email = ?'
        db.get(query, [Usuario, Email], async (Error, usuarioExistente) => {
            if (Error) {
                console.log('Error en la consulta:', Error)
                return res.status(500).json({ Error: 'Error en el servidor' })
            }
            
            if (usuarioExistente) {
                return res.status(409).json({ Error: 'Usuario o email ya existe' })
            }
            
            // Encriptar contraseña
            const hash = await EncriptarContraseña(Contraseña)
            
            // Insertar nuevo admin
            const query2 = 'INSERT INTO Usuarios(Usuario, Contraseña, Nombre, Email, Telefono, Direccion, Rol) VALUES (?,?,?,?,?,?,?)'
            db.run(query2, [Usuario, hash, Nombre, Email, Telefono, Direccion, 'Admin'], function(Error) {
                if (Error) {
                    console.log('Error insertando admin:', Error)
                    return res.status(500).json({ Error: 'Error al crear admin' })
                } else {
                    return res.status(201).json({
                        Mensaje: 'Admin creado exitosamente',
                        ID: this.lastID,
                        Usuario: Usuario,
                        Rol: 'Admin'
                    })
                }
            })
        })
    } catch (error) {
        console.log('Error creando admin:', error)
        return res.status(500).json({ Error: 'Error interno del servidor' })
    }
}

// Obtener estadísticas (SuperAdmin)
const obtenerEstadisticas = (req, res) => {
    const estadisticas = {}
    
    // Contar usuarios por rol
    const queryUsuarios = 'SELECT Rol, COUNT(*) as Cantidad FROM Usuarios WHERE Activo = 1 GROUP BY Rol'
    db.all(queryUsuarios, [], (Error, usuariosPorRol) => {
        if (Error) {
            console.log('Error obteniendo estadísticas de usuarios:', Error)
            return res.status(500).json({ Error: 'Error al obtener estadísticas' })
        }
        
        estadisticas.usuariosPorRol = usuariosPorRol
        
        // Contar productos
        const queryProductos = 'SELECT COUNT(*) as TotalProductos FROM Productos WHERE Activo = 1'
        db.get(queryProductos, [], (Error, totalProductos) => {
            if (Error) {
                console.log('Error obteniendo total de productos:', Error)
                return res.status(500).json({ Error: 'Error al obtener estadísticas' })
            }
            
            estadisticas.totalProductos = totalProductos.TotalProductos
            
            // Contar pedidos
            const queryPedidos = 'SELECT COUNT(*) as TotalPedidos, SUM(Total) as IngresosTotales FROM Pedidos'
            db.get(queryPedidos, [], (Error, pedidos) => {
                if (Error) {
                    console.log('Error obteniendo estadísticas de pedidos:', Error)
                    return res.status(500).json({ Error: 'Error al obtener estadísticas' })
                }
                
                estadisticas.totalPedidos = pedidos.TotalPedidos
                estadisticas.ingresosTotales = pedidos.IngresosTotales || 0
                
                res.json({ estadisticas })
            })
        })
    })
}

module.exports = {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario,
    crearAdmin,
    obtenerEstadisticas
}
