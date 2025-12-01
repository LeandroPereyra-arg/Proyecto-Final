# 🎮 GeekWorld - Tu Mundo Geek

Una aplicación web completa de e-commerce especializada en accesorios gaming, desarrollada con React y Node.js.

## 🚀 Características Principales

### 👥 Sistema de Roles
- **SuperAdmin**: Control total del sistema
- **Admin**: Gestión de productos y usuarios
- **Usuario**: Compras y gestión de carrito
- **Visitante**: Solo visualización de productos

### 🛍️ Funcionalidades de E-commerce
- ✅ Catálogo de productos con filtros por categoría
- ✅ Carrito de compras interactivo con gestión de cantidades
- ✅ Sistema de compras con múltiples métodos de pago (Crédito, Débito, Efectivo)
- ✅ Gestión de stock en tiempo real
- ✅ Panel de administración completo
- ✅ Sistema de facturación e impresión de facturas
- ✅ Sección "Nosotros" con información de la empresa
- ✅ Sistema de autenticación y registro de usuarios

### 🎨 Interfaz Moderna
- ✅ Diseño responsive y moderno
- ✅ Tema gaming con gradientes y efectos
- ✅ Animaciones suaves y transiciones
- ✅ Interfaz intuitiva y fácil de usar
- ✅ Logo de GeekWorld en header y footer
- ✅ Imágenes optimizadas en tarjetas de productos
- ✅ Notificaciones elegantes con SweetAlert2
- ✅ Modales y diálogos interactivos
- ✅ Indicadores visuales de stock y disponibilidad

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
- **SweetAlert2** para notificaciones y alertas elegantes
- **CSS3** con gradientes y animaciones
- **Vite** como bundler

## 📁 Estructura del Proyecto

```
GeekWorld/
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
│   │   │   ├── Header.jsx  # Header con logo GeekWorld y navegación
│   │   │   ├── Footer.jsx  # Footer con logo GeekWorld
│   │   │   ├── Productos.jsx # Catálogo de productos con filtros
│   │   │   ├── Nosotros.jsx # Página "Nosotros" con información de la empresa
│   │   │   ├── Auth.jsx   # Sistema de autenticación (login/registro)
│   │   │   ├── Carrito.jsx # Carrito de compras y checkout
│   │   │   ├── Admin.jsx  # Panel de administración
│   │   │   └── Global/    # Componentes globales
│   │   ├── App.jsx         # Componente principal
│   │   ├── App.css         # Estilos globales
│   │   └── main.jsx        # Punto de entrada
│   ├── public/
│   │   └── img/            # Imágenes de productos
│   └── package.json
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd "GeekWorld validar"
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
- ✅ Realizar compras con múltiples métodos de pago
- ✅ Gestionar su carrito (agregar, eliminar, modificar cantidades)
- ✅ Imprimir facturas de compra
- ✅ Ver historial de pedidos

#### Visitante
- ✅ Ver catálogo de productos
- ✅ Navegar por categorías
- ✅ Ver información de la empresa (Nosotros)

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

- **Tema Gaming**: Colores oscuros con acentos cyan y naranja
- **Gradientes**: Efectos visuales modernos
- **Responsive**: Adaptable a móviles y tablets
- **Animaciones**: Transiciones suaves y efectos hover
- **Iconografía**: Iconos consistentes con React Icons
- **Logo GeekWorld**: Presente en header y footer
- **Imágenes Optimizadas**: Ajustadas correctamente a las tarjetas

## 🔧 Funcionalidades Técnicas

### Seguridad
- Autenticación JWT con tokens seguros
- Encriptación de contraseñas con bcrypt
- Validación de roles en rutas protegidas
- Sanitización de inputs
- Protección de rutas del servidor

### Base de Datos
- SQLite para desarrollo
- Relaciones entre tablas (Usuarios, Productos, Carrito, Pedidos)
- Índices para optimización
- Datos de prueba incluidos
- Gestión automática de stock

### Estado de la Aplicación
- Gestión de estado con React hooks
- Persistencia en localStorage
- Sincronización entre componentes
- Actualización en tiempo real del carrito

### Notificaciones y UX
- SweetAlert2 para alertas elegantes
- Confirmaciones antes de acciones destructivas
- Mensajes de éxito y error personalizados
- Indicadores de carga y procesamiento
- Validación de formularios en tiempo real

## 📱 Navegación y Componentes

### Páginas Principales
- **Productos**: Catálogo principal con filtros por categoría, búsqueda y visualización de detalles
- **Nosotros**: Información sobre la empresa, misión, valores y equipo

### Componentes Interactivos
- **Header**: Navegación principal con logo, menú y acceso rápido al carrito
- **Footer**: Información de contacto y enlaces importantes
- **Auth Modal**: Sistema de login y registro con validación
- **Carrito Modal**: Gestión completa del carrito con checkout
- **Admin Panel**: Panel de administración con pestañas para productos, usuarios y estadísticas

### Funcionalidades del Carrito
- Agregar/eliminar productos
- Modificar cantidades
- Ver resumen de compra
- Selección de método de pago
- Impresión de facturas (opcional después de compra)
- Validación de stock disponible

## ✨ Características Implementadas

### Sistema de Notificaciones
- ✅ Alertas elegantes con SweetAlert2
- ✅ Confirmaciones antes de eliminar productos/usuarios
- ✅ Mensajes de éxito personalizados
- ✅ Alertas de error informativas
- ✅ Notificaciones de acciones completadas

### Sistema de Facturación
- ✅ Generación automática de facturas
- ✅ Facturas con formato HTML imprimible
- ✅ Inclusión de detalles del pedido
- ✅ Opción de imprimir después de compra
- ✅ Información completa del cliente y productos

### Gestión de Carrito
- ✅ Agregar productos al carrito
- ✅ Modificar cantidades
- ✅ Eliminar productos
- ✅ Validación de stock disponible
- ✅ Cálculo automático de totales
- ✅ Resumen de compra antes de finalizar

## 🚀 Próximas Mejoras

- [ ] Sistema de reviews y calificaciones
- [ ] Notificaciones en tiempo real
- [ ] Sistema de cupones y descuentos
- [ ] Panel de analytics avanzado
- [ ] Sistema de wishlist
- [ ] Chat de soporte
- [ ] App móvil con React Native
- [ ] Historial de pedidos para usuarios
- [ ] Sistema de búsqueda avanzada

## 📝 Notas de Desarrollo

- La aplicación está diseñada para ser una demostración completa de e-commerce
- Los métodos de pago son ficticios para fines educativos
- La base de datos se inicializa automáticamente con datos de prueba
- El diseño es completamente responsive y moderno
- Las imágenes de productos se ajustan automáticamente a las tarjetas
- Sistema de notificaciones con SweetAlert2 para mejor UX
- Las facturas se generan en HTML y pueden imprimirse directamente
- El sistema valida stock antes de permitir agregar productos al carrito
- Los usuarios pueden gestionar completamente su carrito antes de finalizar la compra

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

**Desarrollado con ❤️ para la comunidad gaming - GeekWorld**
