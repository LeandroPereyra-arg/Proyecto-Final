// Script de prueba para verificar el registro de usuario
const axios = require('axios');

async function probarRegistro() {
    try {
        console.log('🧪 Probando registro de usuario...');
        
        const datosUsuario = {
            Usuario: 'testuser123',
            Contraseña: '123456',
            Nombre: 'Usuario Test',
            Email: 'test@example.com',
            Telefono: '1234567890',
            Direccion: 'Calle Test 123'
        };
        
        const response = await axios.post('http://localhost:5000/api/auth/register', datosUsuario);
        
        console.log('✅ Registro exitoso!');
        console.log('Respuesta:', response.data);
        
        // Probar login
        console.log('\n🔐 Probando login...');
        const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
            Usuario: 'testuser123',
            Contraseña: '123456'
        });
        
        console.log('✅ Login exitoso!');
        console.log('Token:', loginResponse.data.Token ? 'Generado correctamente' : 'No generado');
        console.log('Usuario:', loginResponse.data.Usuario);
        
    } catch (error) {
        console.error('❌ Error en la prueba:');
        console.error('Status:', error.response?.status);
        console.error('Error:', error.response?.data);
        console.error('Mensaje:', error.message);
    }
}

probarRegistro();
