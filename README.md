# 🎮 GameStore - Tienda de Accesorios Gaming

Una aplicación web completa de e-commerce especializada en accesorios gaming, desarrollada con React y Node.js.

## 🚀 Características Principales

### 👥 Sistema de Roles
- **SuperAdmin**: Control total del sistema
- **Admin**: Gestión de productos y usuarios
- **Usuario**: Compras y gestión de carrito
- **Visitante**: Solo visualización de productos

### 🛍️ Funcionalidades de E-commerce
- ✅ Catálogo de productos con filtros por categoría
- ✅ Carrito de compras interactivo
- ✅ Sistema de compras con múltiples métodos de pago
- ✅ Gestión de stock en tiempo real
- ✅ Panel de administración completo

### 🎨 Interfaz Moderna
- ✅ Diseño responsive y moderno
- ✅ Tema gaming con gradientes y efectos
- ✅ Animaciones suaves y transiciones
- ✅ Interfaz intuitiva y fácil de usar

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** con Express.js
- **SQLite** como base de datos
- **JWT** para autenticación
- **bcrypt** para encriptación de contraseñas
- **CORS** para comunicación frontend-backend

### Frontend
- **React 19** con hooks
- **Axios** para peticiones HTTP
- **React Icons** para iconografía
- **CSS3** con gradientes y animaciones
- **Vite** como bundler

## 📁 Estructura del Proyecto

```
playstorex/
├── Server/                 # Backend
│   ├── src/
│   │   ├── Controller/     # Controladores de lógica
│   │   ├── Database/       # Configuración de BD
│   │   ├── Routers/        # Rutas de la API
│   │   └── Utils/          # Utilidades (Hash, etc.)
│   ├── app.js              # Servidor principal
│   └── package.json
├── Client/                 # Frontend
│   ├── src/
│   │   ├── Components/     # Componentes React
│   │   ├── App.jsx         # Componente principal
│   │   └── App.css         # Estilos globales
│   └── package.json
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd playstorex
```

### 2. Configurar el Backend
```bash
cd Server
npm install
```

### 3. Configurar el Frontend
```bash
cd ../Client
npm install
```

### 4. Ejecutar la aplicación

#### Terminal 1 - Backend
```bash
cd Server
npm start
```
El servidor se ejecutará en `http://localhost:5000`

#### Terminal 2 - Frontend
```bash
cd Client
npm run dev
```
La aplicación se ejecutará en `http://localhost:5173`

## 🔐 Credenciales de Prueba

### SuperAdmin
- **Usuario**: `superadmin`
- **Contraseña**: `admin123`

### Funcionalidades por Rol

#### SuperAdmin
- ✅ Gestión completa de usuarios
- ✅ Crear/editar/eliminar productos
- ✅ Ver estadísticas del sistema
- ✅ Eliminar usuarios y admins
- ✅ Todas las funciones de Admin

#### Admin
- ✅ Crear/editar/eliminar productos
- ✅ Gestionar stock
- ✅ Ver productos
- ✅ Todas las funciones de Usuario

#### Usuario
- ✅ Ver catálogo de productos
- ✅ Agregar productos al carrito
- ✅ Realizar compras
- ✅ Gestionar su carrito

#### Visitante
- ✅ Ver catálogo de productos
- ✅ Navegar por categorías

## 📊 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registro de usuario

### Productos
- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener producto por ID
- `POST /api/productos` - Crear producto (Admin/SuperAdmin)
- `PUT /api/productos/:id` - Actualizar producto (Admin/SuperAdmin)
- `DELETE /api/productos/:id` - Eliminar producto (Admin/SuperAdmin)

### Carrito
- `GET /api/carrito` - Obtener carrito del usuario
- `POST /api/carrito/agregar` - Agregar producto al carrito
- `PUT /api/carrito/actualizar` - Actualizar cantidad
- `POST /api/carrito/comprar` - Procesar compra

### Administración (SuperAdmin)
- `GET /api/admin/usuarios` - Obtener todos los usuarios
- `DELETE /api/admin/usuarios/:id` - Eliminar usuario
- `GET /api/admin/estadisticas` - Obtener estadísticas

## 🎨 Características de Diseño

- **Tema Gaming**: Colores oscuros con acentos cyan y rojo
- **Gradientes**: Efectos visuales modernos
- **Responsive**: Adaptable a móviles y tablets
- **Animaciones**: Transiciones suaves y efectos hover
- **Iconografía**: Iconos consistentes con React Icons

## 🔧 Funcionalidades Técnicas

### Seguridad
- Autenticación JWT
- Encriptación de contraseñas con bcrypt
- Validación de roles en rutas protegidas
- Sanitización de inputs

### Base de Datos
- SQLite para desarrollo
- Relaciones entre tablas
- Índices para optimización
- Datos de prueba incluidos

### Estado de la Aplicación
- Gestión de estado con React hooks
- Persistencia en localStorage
- Sincronización entre componentes

## 🚀 Próximas Mejoras

- [ ] Sistema de reviews y calificaciones
- [ ] Notificaciones en tiempo real
- [ ] Sistema de cupones y descuentos
- [ ] Integración con pasarelas de pago reales
- [ ] Panel de analytics avanzado
- [ ] Sistema de wishlist
- [ ] Chat de soporte
- [ ] App móvil con React Native

## 📝 Notas de Desarrollo

- La aplicación está diseñada para ser una demostración de e-commerce
- Los métodos de pago son ficticios para fines educativos
- La base de datos se inicializa automáticamente con datos de prueba
- El diseño es completamente responsive y moderno

## 🤝 Contribuciones

Este es un proyecto de demostración. Si deseas contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ para la comunidad gaming**
