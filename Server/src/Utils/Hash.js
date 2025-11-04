// libreria para encriptar 
const bcrypt = require('bcrypt');

// metodo de seguridad
const saltRounds = 10;

// funcion para encriptar
const EncriptarContraseña = async (Contraseña) => {
    const salt = await bcrypt.genSalt(saltRounds)
    return bcrypt.hash(Contraseña, salt)
}

// funcion para comparar contraseñas
const CompararContraseña = async (Contraseña, hash) => {
    return bcrypt.compare(Contraseña, hash)
}

// funcion para generar hash (alias para compatibilidad)
const hashPassword = async (password) => {
    return EncriptarContraseña(password)
}

module.exports = { EncriptarContraseña, CompararContraseña, hashPassword }
