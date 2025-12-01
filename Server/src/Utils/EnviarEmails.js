const nodemailer = require('nodemailer')
require('dotenv').config()

// Configuración del servicio de correo
const DatosEmail = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

// Función para enviar correo de verificación
async function EnviarCorreo(Nombre, Email, TokenEmail) {
    try {
        const hipervinculo_validacion = `http://localhost:5000/api/auth/verificar/${TokenEmail}`
        
        const opciones = {
            from: process.env.EMAIL_USER,
            to: Email,
            subject: "Confirmar Tu Cuenta Creada 🎮",
            html: `
      <div style="
        font-family: Arial, sans-serif;
        background-color: #f6f9fc;
        padding: 40px 0;
        color: #333;
      ">
        <div style="
          max-width: 600px;
          margin: auto;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          overflow: hidden;
        ">
          <div style="background-color: #007bff; color: white; padding: 20px 30px;">
            <h2 style="margin: 0;">¡Bienvenido a GameStore! 🎉</h2>
          </div>

          <div style="padding: 30px;">
            <p style="font-size: 16px;">Hola <strong>${Nombre}</strong>,</p>
            <p style="font-size: 15px; line-height: 1.6;">
              Gracias por registrarte en <strong>GameStore</strong>.
              Para activar tu cuenta y comenzar a disfrutar de todas las funcionalidades, por favor verifica tu correo electrónico haciendo clic en el siguiente botón:
            </p>

            <div style="text-align: center; margin: 35px 0;">
              <a href="${hipervinculo_validacion}" target="_blank" style="
                background-color: #007bff;
                color: white;
                text-decoration: none;
                padding: 14px 30px;
                border-radius: 8px;
                font-weight: bold;
                font-size: 16px;
                display: inline-block;
              ">
                Verificar mi cuenta ✓
              </a>
            </div>

            <p style="font-size: 14px; color: #555;">
              Si el botón no funciona, también puedes copiar y pegar este enlace en tu navegador:
            </p>

            <p style="
              font-size: 13px;
              color: #007bff;
              word-break: break-all;
            ">
              ${hipervinculo_validacion}
            </p>

            <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
            <p style="font-size: 13px; color: #777;">
              Este correo fue enviado automáticamente. Por favor, no respondas a este mensaje.
              <br><br>
              Si no realizaste este registro, puedes ignorar este correo de forma segura.
            </p>
          </div>

          <div style="background-color: #f0f0f0; text-align: center; padding: 15px; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} GameStore. Todos los derechos reservados.
          </div>
        </div>
      </div>
    `
        }
        
        await DatosEmail.sendMail(opciones)
        console.log(`Email de verificación enviado a ${Email}`)
    } catch (error) {
        console.error('Error enviando correo:', error)
    }
}

// Función para enviar correo de recuperación de contraseña
async function EnviarCorreoRecuperacion(Nombre, Email, TokenRecuperacion) {
    try {
        const hipervinculo_recuperacion = `http://localhost:5000/api/auth/recuperar-clave/${TokenRecuperacion}`
        
        const opciones = {
            from: process.env.EMAIL_USER,
            to: Email,
            subject: "Recuperación de Contraseña 🔐",
            html: `
      <div style="
        font-family: Arial, sans-serif;
        background-color: #f6f9fc;
        padding: 40px 0;
        color: #333;
      ">
        <div style="
          max-width: 600px;
          margin: auto;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          overflow: hidden;
        ">
          <div style="background-color: #dc3545; color: white; padding: 20px 30px;">
            <h2 style="margin: 0;">Recuperar Contraseña</h2>
          </div>

          <div style="padding: 30px;">
            <p style="font-size: 16px;">Hola <strong>${Nombre}</strong>,</p>
            <p style="font-size: 15px; line-height: 1.6;">
              Recibimos una solicitud para restablecer tu contraseña de GameStore.
              Si fuiste tú quien solicitó este cambio, haz clic en el siguiente botón para crear una nueva contraseña:
            </p>

            <div style="text-align: center; margin: 35px 0;">
              <a href="${hipervinculo_recuperacion}" target="_blank" style="
                background-color: #dc3545;
                color: white;
                text-decoration: none;
                padding: 14px 30px;
                border-radius: 8px;
                font-weight: bold;
                font-size: 16px;
                display: inline-block;
              ">
                Restablecer Contraseña 🔑
              </a>
            </div>

            <p style="font-size: 14px; color: #555;">
              Si el botón no funciona, también puedes copiar y pegar este enlace en tu navegador:
            </p>

            <p style="
              font-size: 13px;
              color: #dc3545;
              word-break: break-all;
            ">
              ${hipervinculo_recuperacion}
            </p>

            <p style="font-size: 13px; color: #ff6b6b; font-weight: bold; margin-top: 20px;">
              ⚠️ Este enlace expirará en 1 hora por seguridad.
            </p>

            <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
            <p style="font-size: 13px; color: #777;">
              Este correo fue enviado automáticamente. Por favor, no respondas a este mensaje.
              <br><br>
              Si no solicitaste restablecer tu contraseña, puedes ignorar este correo de forma segura. Tu cuenta permanecerá segura.
            </p>
          </div>

          <div style="background-color: #f0f0f0; text-align: center; padding: 15px; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} GameStore. Todos los derechos reservados.
          </div>
        </div>
      </div>
    `
        }
        
        await DatosEmail.sendMail(opciones)
        console.log(`Email de recuperación enviado a ${Email}`)
    } catch (error) {
        console.error('Error enviando correo de recuperación:', error)
    }
}

module.exports = { EnviarCorreo, EnviarCorreoRecuperacion }
