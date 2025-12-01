const { EncriptarContraseña, CompararContraseña } = require("../Utils/Hash")
const db = require("../Database/db")
const jwt = require('jsonwebtoken')
const { EnviarCorreo } = require("../Utils/EnviarEmails")

// Registro de usuario
const RegistroUsuario = async (req, res) => {
    const { Usuario, Contraseña, Nombre, Email, Telefono, Direccion } = req.body;
    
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

            try {
                // Encriptar contraseña
                const hash = await EncriptarContraseña(Contraseña)
                
                // Insertar nuevo usuario
                const query2 = 'INSERT INTO Usuarios(Usuario, Contraseña, Nombre, Email, Telefono, Direccion, Rol) VALUES (?,?,?,?,?,?,?)'
                
                db.run(query2, [Usuario, hash, Nombre, Email, Telefono || '', Direccion || '', 'Usuario'], function(Error) {
                    if (Error) {
                        console.log('Error insertando usuario:', Error)
                        return res.status(500).json({ Error: 'Error al crear usuario' })
                    } else {
                        const usuarioID = this.lastID
                        const token = jwt.sign(
                            {
                                id: usuarioID,
                                usuario: Usuario,
                                rol: "Usuario"
                            },
                            process.env.JWT_SECRET || "secret_key",
                            { expiresIn: "24h" }
                        )
                        // Enviar correo de verificación
                        EnviarCorreo(Nombre, Email, token)
                        return res.status(201).json({
                            Mensaje: "Usuario registrado exitosamente. Revisa tu correo para verificar tu cuenta.",
                            Token: token,
                            Usuario: {
                                ID: usuarioID,
                                Usuario: Usuario,
                                Nombre: Nombre,
                                Email: Email,
                                Rol: "Usuario"
                            }
                        })
                    }
                })
            } catch (hashError) {
                console.log('Error encriptando contraseña:', hashError)
                return res.status(500).json({ Error: 'Error al procesar contraseña' })
            }
        })
    } catch (error) {
        console.log('Error en registro:', error)
        return res.status(500).json({ Error: 'Error interno del servidor' })
    }
}

// Login de usuario
const Login = async (req, res) => {
    const { Usuario, Contraseña } = req.body
    
    if (!Usuario || !Contraseña) {
        return res.status(400).json({ Error: 'Usuario y contraseña son requeridos' })
    }

    try {
        const query = 'SELECT * FROM Usuarios WHERE Usuario = ? AND Activo = 1'
        db.get(query, [Usuario], async (Error, usuario) => {
            if (Error) {
                console.log('Error en la consulta:', Error)
                return res.status(500).json({ Error: 'Error en el servidor' })
            }

            if (!usuario) {
                return res.status(401).json({ Error: 'Credenciales inválidas' })
            }

            const contraseñaValida = await CompararContraseña(Contraseña, usuario.Contraseña)
            
            if (!contraseñaValida) {
                return res.status(401).json({ Error: 'Credenciales inválidas' })
            }

            // Generar token JWT
            const token = jwt.sign(
                { 
                    id: usuario.ID, 
                    usuario: usuario.Usuario, 
                    rol: usuario.Rol 
                },
                process.env.JWT_SECRET || 'secret_key',
                { expiresIn: '24h' }
            )

            res.json({
                Mensaje: 'Login exitoso',
                Token: token,
                Usuario: {
                    ID: usuario.ID,
                    Usuario: usuario.Usuario,
                    Nombre: usuario.Nombre,
                    Email: usuario.Email,
                    Rol: usuario.Rol
                }
            })
        })
    } catch (error) {
        console.log('Error en login:', error)
        return res.status(500).json({ Error: 'Error interno del servidor' })
    }
}

// Middleware para verificar token
const verificarToken = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '')
    
    if (!token) {
        return res.status(401).json({ Error: 'Token no proporcionado' })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key')
        req.usuario = decoded
        next()
    } catch (error) {
        return res.status(401).json({ Error: 'Token inválido' })
    }
}

// Middleware para verificar rol
const verificarRol = (roles) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ Error: 'Usuario no autenticado' })
        }
        
        if (!roles.includes(req.usuario.rol)) {
            return res.status(403).json({ Error: 'Acceso denegado' })
        }
        
        next()
    }
}

module.exports = { RegistroUsuario, Login, verificarToken, verificarRol }

