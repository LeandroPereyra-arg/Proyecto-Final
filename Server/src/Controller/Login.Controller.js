const { hashPassword } = require("../Utils/Hash")
const { CompararContraseña, EncriptarContraseña } = require('../Utils/Hash')
const db = require("../Database/db")

// Mantener funciones existentes para compatibilidad
const RegistroUsuario = async (req, res) => {
    const { Usuario, Contraseña, Nombre } = req.body;
    if (!Usuario || !Contraseña || !Nombre) {
        console.error('Campos Vacios')
        return res.status(404).json({ Error: 'Campos vacios' })
    }
    
    const query = 'SELECT * FROM Usuarios WHERE Usuario=?'
    
    db.get(query, [Usuario], async (Error, Tabla) => {
        if (Error) {
            console.log('Error en la consulta')
            return res.status(500).json({ Error: 'error en server o query' })
        }
        if (Tabla) {
            console.log('Usuario Existente')
            return res.status(201).json({ Error: 'usuario existente' })
        }
        
        const hash = await EncriptarContraseña(Contraseña)
        const query2 = 'INSERT INTO Usuarios(Usuario,Contraseña,Nombre)VALUES (?,?,?)'
        db.run(query2, [Usuario, hash, Nombre], function(Error) {
            if (Error) {
                console.log('Error en la consulta')
                return res.status(500).json({ Error: 'error en server o query' })
            }
            else {
                return res.status(201).json({
                    Mensaje: 'Usuario Registrado',
                    Id: this.lastID,
                    Usuario
                })
            }
        })
    })
}

const Login = async (req, res) => {
    const { Usuario, Contraseña } = req.body
    const hash = await hashPassword(Contraseña);

    const query = `SELECT * FROM Usuarios WHERE Usuario=?`
    db.get(query, [Usuario], async (Error, Tabla) => {
        if (Error) {
            console.error('Error en server')
            return res.status(500).json({ Error: 'error en server o query' })
        }

        if (!Tabla) {
            console.log('Usuario no encontrado')
            return res.status(401).json({ Error: 'Credenciales inválidas' })
        }
        
        if (!Usuario) {
            console.error('Campos Vacios')
            return res.status(404).json({ Error: 'Campos vacios' })
        }
        
        const hashed = await CompararContraseña(Contraseña, Tabla.Contraseña)
        
        if (!hashed) {
            return res.status(401).json({ Error: 'Credenciales inválidas' })
        }

        res.json({
            mensaje: 'Bienvenido',
            Usuario: Tabla.Usuario,
            Rol: Tabla.Rol || 'Usuario'
        })
    })
}

module.exports = { RegistroUsuario, Login }