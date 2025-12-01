import React from "react";
import './Nosotros.css';

export default function Nosotros() {
  return (
    <div className="nosotros-container">
      <section className="nosotros-header">
        <h1>Nosotros</h1>
        <p>
          Somos una tienda dedicada al mundo gamer. Vendemos sillas, auriculares,
          teclados, mouse y accesorios diseñados para mejorar tu experiencia
          mientras jugás, trabajás o streameás.
        </p>
      </section>

      <section className="nosotros-mision">
        <div>
          <h2>Nuestra misión</h2>
          <p>
            Brindarte productos gamer de calidad, con estilo y pensados para tu
            comodidad. Queremos que armes tu setup soñado con productos
            confiables, modernos y accesibles.
          </p>
        </div>
        <img
          src="/img/setup.jpg"
          alt="Gamer profesional"
        />
      </section>

      <section className="nosotros-vision">
        <img
          src="/img/gamer-jugador-profesionales.jpg"
          alt="Setup gamer profesional"
        />
        <div>
          <h2>Nuestra visión</h2>
          <p>
            Ser la tienda de referencia en el mundo gamer, reconocida por nuestra
            pasión, innovación y compromiso con la comunidad. Aspiramos a que cada
            gamer encuentre aquí no solo productos, sino un lugar donde hacer realidad
            su setup ideal.
          </p>
        </div>
      </section>

      <section className="nosotros-historia">
        <h2>Nuestra historia</h2>
        <div className="historia-content">
          <p>
            GeekWorld nació de la pasión por el gaming y la tecnología. Todo comenzó
            cuando un grupo de amigos, todos gamers apasionados, se dio cuenta de que
            encontrar productos de calidad a precios accesibles era una tarea difícil.
          </p>
          <p>
            Decidimos crear un espacio donde la comunidad gamer pudiera encontrar todo
            lo necesario para armar su setup soñado: desde sillas ergonómicas hasta
            periféricos de última generación, siempre con el mejor asesoramiento y
            atención personalizada.
          </p>
          <p>
            Hoy, seguimos creciendo junto a nuestra comunidad, siempre escuchando
            sus necesidades y adaptándonos para ofrecerles lo mejor del mundo gamer.
          </p>
        </div>
      </section>

      <section className="nosotros-valores">
        <h2>Nuestros valores</h2>
        <div className="valores-grid">
          <div className="valor-card">
            <h3>Calidad</h3>
            <p>
              Productos duraderos y diseñados para el máximo rendimiento.
            </p>
          </div>

          <div className="valor-card">
            <h3>Confianza</h3>
            <p>
              Siempre transparentes y comprometidos con cada cliente.
            </p>
          </div>

          <div className="valor-card">
            <h3>Comunidad</h3>
            <p>
              Somos parte del mundo gamer y apoyamos a creadores y jugadores.
            </p>
          </div>

          <div className="valor-card">
            <h3>Innovación</h3>
            <p>
              Siempre al día con las últimas tendencias y tecnologías del gaming.
            </p>
          </div>

          <div className="valor-card">
            <h3>Compromiso</h3>
            <p>
              Dedicados a brindar la mejor experiencia de compra y post-venta.
            </p>
          </div>

          <div className="valor-card">
            <h3>Pasión</h3>
            <p>
              Amamos el gaming tanto como nuestros clientes y eso se refleja en todo lo que hacemos.
            </p>
          </div>
        </div>
      </section>

      <section className="nosotros-servicios">
        <h2>¿Qué ofrecemos?</h2>
        <div className="servicios-grid">
          <div className="servicio-card">
            <div className="servicio-icon">🎮</div>
            <h3>Productos Premium</h3>
            <p>
              Selección cuidadosa de las mejores marcas y productos del mercado gamer.
            </p>
          </div>

          <div className="servicio-card">
            <div className="servicio-icon">🚚</div>
            <h3>Envíos Rápidos</h3>
            <p>
              Entregas rápidas y seguras a todo el país para que disfrutes tu compra cuanto antes.
            </p>
          </div>

          <div className="servicio-card">
            <div className="servicio-icon">💬</div>
            <h3>Asesoramiento</h3>
            <p>
              Nuestro equipo te ayuda a elegir el producto perfecto para tu setup.
            </p>
          </div>

          <div className="servicio-card">
            <div className="servicio-icon">🛡️</div>
            <h3>Garantía</h3>
            <p>
              Todos nuestros productos cuentan con garantía oficial y soporte técnico.
            </p>
          </div>

          <div className="servicio-card">
            <div className="servicio-icon">💰</div>
            <h3>Precios Competitivos</h3>
            <p>
              Los mejores precios del mercado sin comprometer la calidad.
            </p>
          </div>

          <div className="servicio-card">
            <div className="servicio-icon">🔄</div>
            <h3>Facilidad de Cambio</h3>
            <p>
              Política de cambios y devoluciones simple y transparente.
            </p>
          </div>
        </div>
      </section>

      <section className="nosotros-estadisticas">
        <h2>GeekWorld en números</h2>
        <div className="estadisticas-grid">
          <div className="estadistica-card">
            <div className="estadistica-numero">1000+</div>
            <div className="estadistica-label">Clientes satisfechos</div>
          </div>

          <div className="estadistica-card">
            <div className="estadistica-numero">500+</div>
            <div className="estadistica-label">Productos disponibles</div>
          </div>

          <div className="estadistica-card">
            <div className="estadistica-numero">50+</div>
            <div className="estadistica-label">Marcas premium</div>
          </div>

          <div className="estadistica-card">
            <div className="estadistica-numero">24/7</div>
            <div className="estadistica-label">Soporte disponible</div>
          </div>
        </div>
      </section>

      <section className="nosotros-equipo">
        <h2>Nuestro equipo</h2>
        <p>
          Somos un grupo de apasionados por la tecnología y el gaming que busca
          ofrecer lo mejor en atención y productos para tu setup.
        </p>

        <div className="equipo-grid">
          <div className="equipo-card">
            <div className="equipo-card-image">
              <img src="/img/Leandro.jpg" alt="Backend" />
            </div>
            <h4>Leandro Pereyra</h4>
            <p>Desarrollador Backend</p>
            <p className="equipo-descripcion">Se encarga del servidor, base de datos y APIs que hacen funcionar toda la plataforma.</p>
          </div>

          <div className="equipo-card">
            <div className="equipo-card-image">
              <img src="/img/luna2.jpg" alt="Frontend" />
            </div>
            <h4>Luna Maldonado</h4>
            <p>Desarrollador Frontend</p>
            <p className="equipo-descripcion">Diseña y desarrolla la interfaz de usuario, asegurando una experiencia visual atractiva y funcional.</p>
          </div>

          <div className="equipo-card">
            <div className="equipo-card-image">
              <img src="/img/magali.jpg" alt="Documentación" />
            </div>
            <h4>Magali Ortiz</h4>
            <p>Especialista en Documentación</p>
            <p className="equipo-descripcion">Crea y mantiene toda la documentación técnica y de usuario del proyecto.</p>
          </div>

          <div className="equipo-card">
            <div className="equipo-card-image">
              <img src="/img/Candela.jpg" alt="Marketing" />
            </div>
            <h4>Candela Veltri</h4>
            <p>Especialista en Marketing</p>
            <p className="equipo-descripcion">Gestiona la estrategia de marketing, redes sociales y comunicación con los clientes.</p>
          </div>

          <div className="equipo-card">
            <div className="equipo-card-image">
              <img src="/img/Alex.jpg" alt="Ayudante General" />
            </div>
            <h4>Alex Cora</h4>
            <p>Asistente General</p>
            <p className="equipo-descripcion">Brinda apoyo en diversas áreas del proyecto, asegurando que todo funcione de manera coordinada.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

