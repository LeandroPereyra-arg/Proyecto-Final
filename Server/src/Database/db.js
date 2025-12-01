// utilizamos la dependencia sqlite3
const SQLite = require('sqlite3')

// utilizamos la dependencia path para indicar ubicacion
const path = require('path')
const Module = require('module')

// indicamos la ubicacion de la base de datos
const dbubicacion = path.resolve(__dirname, './Sistema.db')

const bcrypt = require('bcrypt')

const db = new SQLite.Database(dbubicacion, (Error) => {
    if (Error) {
        console.log(' Error en :', Error)
    } else {
        console.log('Base de datos creada')

        // Crear todas las tablas primero
        const crearTablas = () => {
            return new Promise((resolve, reject) => {
                let tablasCreadas = 0
                const totalTablas = 5

                const verificarCompletado = () => {
                    tablasCreadas++
                    if (tablasCreadas === totalTablas) {
                        resolve()
                    }
                }

                // Tabla de usuarios con roles
                db.run(`
                    CREATE TABLE IF NOT EXISTS Usuarios(
                        ID INTEGER PRIMARY KEY AUTOINCREMENT,
                        Usuario TEXT UNIQUE, 
                        Contraseña TEXT, 
                        Nombre TEXT,
                        Email TEXT UNIQUE,
                        Telefono TEXT,
                        Direccion TEXT,
                        Rol TEXT DEFAULT 'Usuario',
                        FechaCreacion DATETIME DEFAULT CURRENT_TIMESTAMP,
                        Activo INTEGER DEFAULT 1
                    )
                `, (Error) => {
                    if (Error) {
                        console.log('Error creando tabla Usuarios:', Error)
                    } else {
                        console.log('Tabla Usuarios creada')
                    }
                    verificarCompletado()
                })

                // Tabla de productos
                db.run(`
                    CREATE TABLE IF NOT EXISTS Productos(
                        ID INTEGER PRIMARY KEY AUTOINCREMENT,
                        Nombre TEXT NOT NULL,
                        Descripcion TEXT,
                        Precio REAL NOT NULL,
                        Stock INTEGER DEFAULT 0,
                        Categoria TEXT,
                        Imagen TEXT,
                        Activo INTEGER DEFAULT 1,
                        FechaCreacion DATETIME DEFAULT CURRENT_TIMESTAMP
                    )
                `, (Error) => {
                    if (Error) {
                        console.log('Error creando tabla Productos:', Error)
                    } else {
                        console.log('Tabla Productos creada')
                    }
                    verificarCompletado()
                })

                // Tabla de carrito
                db.run(`
                    CREATE TABLE IF NOT EXISTS Carrito(
                        ID INTEGER PRIMARY KEY AUTOINCREMENT,
                        UsuarioID INTEGER,
                        ProductoID INTEGER,
                        Cantidad INTEGER DEFAULT 1,
                        FechaAgregado DATETIME DEFAULT CURRENT_TIMESTAMP,
                        FOREIGN KEY (UsuarioID) REFERENCES Usuarios(ID),
                        FOREIGN KEY (ProductoID) REFERENCES Productos(ID)
                    )
                `, (Error) => {
                    if (Error) {
                        console.log('Error creando tabla Carrito:', Error)
                    } else {
                        console.log('Tabla Carrito creada')
                    }
                    verificarCompletado()
                })

                // Tabla de pedidos
                db.run(`
                    CREATE TABLE IF NOT EXISTS Pedidos(
                        ID INTEGER PRIMARY KEY AUTOINCREMENT,
                        UsuarioID INTEGER,
                        Total REAL NOT NULL,
                        MetodoPago TEXT NOT NULL,
                        Estado TEXT DEFAULT 'Pendiente',
                        FechaPedido DATETIME DEFAULT CURRENT_TIMESTAMP,
                        FOREIGN KEY (UsuarioID) REFERENCES Usuarios(ID)
                    )
                `, (Error) => {
                    if (Error) {
                        console.log('Error creando tabla Pedidos:', Error)
                    } else {
                        console.log('Tabla Pedidos creada')
                    }
                    verificarCompletado()
                })

                // Tabla de detalles de pedidos
                db.run(`
                    CREATE TABLE IF NOT EXISTS DetallesPedido(
                        ID INTEGER PRIMARY KEY AUTOINCREMENT,
                        PedidoID INTEGER,
                        ProductoID INTEGER,
                        Cantidad INTEGER NOT NULL,
                        Precio REAL NOT NULL,
                        FOREIGN KEY (PedidoID) REFERENCES Pedidos(ID),
                        FOREIGN KEY (ProductoID) REFERENCES Productos(ID)
                    )
                `, (Error) => {
                    if (Error) {
                        console.log('Error creando tabla DetallesPedido:', Error)
                    } else {
                        console.log('Tabla DetallesPedido creada')
                    }
                    verificarCompletado()
                })
            })
        }

        // Crear tablas y luego insertar datos
        crearTablas().then(() => {
            // Seed con UPSERT y variables de entorno
            try {
                const saUser = process.env.SEED_SUPERADMIN_USER || 'rootmaster'
                const saPass = process.env.SEED_SUPERADMIN_PASS || 'Root!234'
                const saName = process.env.SEED_SUPERADMIN_NAME || 'Root Master'
                const saEmail = process.env.SEED_SUPERADMIN_EMAIL || 'root@gamestore.com'
                const adUser = process.env.SEED_ADMIN_USER || 'manager'
                const adPass = process.env.SEED_ADMIN_PASS || 'Manage!234'
                const adName = process.env.SEED_ADMIN_NAME || 'Store Manager'
                const adEmail = process.env.SEED_ADMIN_EMAIL || 'manager@gamestore.com'

                const upsertUser = (usuario, passPlano, nombre, email, rol) => {
                    try {
                        const hash = bcrypt.hashSync(passPlano, 10)
                        // ¿Existe el usuario?
                        db.get(`SELECT ID FROM Usuarios WHERE Usuario = ?`, [usuario], (selErr, row) => {
                            if (selErr) {
                                console.log(`Error buscando ${rol}:`, selErr)
                                return
                            }
                            if (row) {
                                // Actualizar datos principales sin tocar email para evitar conflicto UNIQUE
                                db.run(
                                    `UPDATE Usuarios SET Contraseña = ?, Nombre = ?, Rol = ?, Activo = 1 WHERE ID = ?`,
                                    [hash, nombre, rol, row.ID],
                                    (updErr) => {
                                        if (updErr) {
                                            console.log(`Error actualizando ${rol}:`, updErr)
                                        } else {
                                            console.log(`${rol} actualizado`)
                                        }
                                    }
                                )
                            } else {
                                // Intentar insertar; si falla por email duplicado, reintentar con email alternativo
                                const tryInsert = (emailToUse) => {
                                    db.run(
                                        `INSERT INTO Usuarios(Usuario, Contraseña, Nombre, Email, Rol, Activo) VALUES (?,?,?,?,?,1)`,
                                        [usuario, hash, nombre, emailToUse, rol],
                                        (insErr) => {
                                            if (insErr) {
                                                if (String(insErr).includes('UNIQUE') && String(insErr).includes('Email')) {
                                                    const altEmail = email.replace('@', `+seed_${Date.now()}@`)
                                                    return tryInsert(altEmail)
                                                }
                                                console.log(`Error insertando ${rol}:`, insErr)
                                            } else {
                                                console.log(`${rol} creado`)
                                            }
                                        }
                                    )
                                }
                                tryInsert(email)
                            }
                        })
                    } catch (e) {
                        console.log(`Error generando hash para ${rol}:`, e)
                    }
                }

                upsertUser(saUser, saPass, saName, saEmail, 'SuperAdmin')
                upsertUser(adUser, adPass, adName, adEmail, 'Admin')
            } catch (seedError) {
                console.log('Error en seed de usuarios:', seedError)
            }

            // Insertar algunos productos de ejemplo solo si la tabla está vacía
            db.get(`SELECT COUNT(*) as count FROM Productos`, [], (Error, row) => {
                if (Error) {
                    console.log('Error verificando productos:', Error)
                    return
                }
                
                if (row.count === 0) {
                    db.run(`
                        INSERT INTO Productos (Nombre, Descripcion, Precio, Stock, Categoria, Imagen) VALUES 
                        ('Teclado Mecánico Logitech RGB', 'Teclado mecánico gaming con retroiluminación RGB', 89.99, 50, 'Teclados', 'teclado2.png'),
                        ('Mouse Gaming SteelSeries', 'Mouse óptico de alta precisión para gaming', 45.99, 30, 'Mouse', 'mouse1.png'),
                        ('Auriculares Gaming HyperX', 'Auriculares con micrófono y sonido surround', 79.99, 25, 'Audio', 'auriculares1.png'),
                        ('Monitor 144Hz LG', 'Monitor gaming de 24 pulgadas con 144Hz', 299.99, 15, 'Monitores', 'monitor-144hz.jpg'),
                        ('Silla Gaming', 'Silla ergonómica para gaming con soporte lumbar', 199.99, 10, 'Muebles', 'silla1.png')
                    `, (Error) => {
                        if (Error) {
                            console.log('Error insertando productos:', Error)
                        } else {
                            console.log('Productos de ejemplo insertados')
                        }
                    })
                } else {
                    console.log('Productos ya existen en la base de datos')
                }
            })
        })
    }
})

module.exports = db;