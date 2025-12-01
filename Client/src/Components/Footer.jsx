import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="gamer-footer">
      <div className="gf-container">
        <div className="gf-brand">
          <div className="gf-logo" aria-hidden="true">
            <img src="/img/logo.jpeg" alt="GeekWorld Logo" style={{ width: '48px', height: '48px', borderRadius: '10px' }} />
          </div>
          <div>
            <h3>GEEK WORLD</h3>
          </div>
        </div>

        <nav className="links" aria-label="Footer navigation">
          <a href="https://maps.app.goo.gl/kEpDGeZVfo28eHMK6">Ubicacion</a>
          <a href="https://www.instagram.com/geekworld.ok/">Instagram</a>
        </nav>
      </div>

      <div className="gf-bottom">
        <div className="gf-social">
        </div>
      </div>
    </footer>
  )
}

export default Footer
