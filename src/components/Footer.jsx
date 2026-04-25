import React from 'react'

const Footer = () => {
  return (
<footer className="pt-5 pb-4 mt-5" style={{ backgroundColor: '#032541', color: '#fff' }}>
  <div className="container">
    <div className="row g-4 justify-content-center">
      {/* Columna del Logo / Branding */}
      <div className="col-md-3 d-flex flex-column align-items-md-end text-center text-md-end">
        <img 
          src="/descarga.svg"
          alt="Tu Marca Logo" 
          style={{ width: '130px', marginBottom: '2rem' }}
        />
        <a href="#" className="btn btn-light fw-bold text-uppercase px-3 py-2" style={{ color: '#01b4e4' }}>
          Únete a la Comunidad
        </a>
      </div>

      {/* Secciones de Enlaces (Estilo TMDB) */}
      <div className="col-6 col-md-2">
        <h5 className="text-uppercase fw-bold mb-3 fs-6">Lo básico</h5>
        <ul className="list-unstyled lh-lg">
          <li><a href="#" className="text-white text-decoration-none opacity-75">Sobre Tu Marca</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Contacto</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Foros de apoyo</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Estado del sistema</a></li>
        </ul>
      </div>

      <div className="col-6 col-md-2">
        <h5 className="text-uppercase fw-bold mb-3 fs-6">Involúcrate</h5>
        <ul className="list-unstyled lh-lg">
          <li><a href="#" className="text-white text-decoration-none opacity-75">Añadir película</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Añadir serie</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Contribuciones</a></li>
        </ul>
      </div>

      <div className="col-6 col-md-2">
        <h5 className="text-uppercase fw-bold mb-3 fs-6">Comunidad</h5>
        <ul className="list-unstyled lh-lg">
          <li><a href="#" className="text-white text-decoration-none opacity-75">Directrices</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Discusiones</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Tabla de clasificación</a></li>
        </ul>
      </div>

      <div className="col-6 col-md-2">
        <h5 className="text-uppercase fw-bold mb-3 fs-6">Legal</h5>
        <ul className="list-unstyled lh-lg">
          <li><a href="#" className="text-white text-decoration-none opacity-75">Términos de uso</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Política de privacidad</a></li>
          <li><a href="#" className="text-white text-decoration-none opacity-75">Política de DMCA</a></li>
        </ul>
      </div>
    </div>

    {/* Sección inferior - Copyright */}
    <div className="text-center mt-5">
      <p className="text-white-50 small mb-0">
        © 2026 <span className="fw-bold">TU MARCA</span>. Hecho con pasión en Carabobo, Venezuela.
      </p>
    </div>
  </div>
</footer>

  )
}

export default Footer