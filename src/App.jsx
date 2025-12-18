
import './styles.css'

// Intentamos importar la imagen subida como avatar.
// Si el archivo no está presente, coloca "wp3431546.jpg" dentro de src/assets.
import avatar from './assets/wp3431546.jpg'

export default function App() {
  return (
    <div className="container">
      <div className="card">
        <header>
          <img src={avatar} alt="Foto de perfil de Edwin Santiago Catañeda Delgado" className="avatar" />
          <div>
            <h1>Edwin Santiago Catañeda Delgado</h1>
            <div className="subtitle">C.C 1000132842· BST - BACKUP SUPPORT IN SITE</div>
            <div className="contact">
              <span>Bogotá, Colombia Calle 69 Sur No. 77 L 88</span>
              <span>323 369 27-46</span>
              <a href="mailto:politre120@gmail.com">politre120@gmail.com</a>
            </div>
          </div>
        </header>

        <main>
          <section className="grid-1">
            <h2>Perfil profesional</h2>
            <p>
              técnico en sistemas con experiencia en el mantenimiento de equipos de cómputo y monitoreo de los diferentes elementos de la infraestructura tecnológica de la empresa y gestión de incidencias tecnológicas. Destaco por mi escucha activa y mi capacidad de comprender ordenes, puedo trabajar en equipo con la oportunidad de dar ideas y aumentar conocimientos propios.
            </p>
          </section>

          <section>
            <h2>Experiencia laboral</h2>

            <h3>Stefanini LATAM — IT · BST - BACKUP SUPPORT IN SITE</h3>
            <div>Bogotá · Abril-2025 – Actualidad</div>
            <ul>
              <li>Soporte N1 en sitio: revisión, diagnóstico y solución de incidentes y requerimientos.</li>
              <li>Gestión de tickets provenientes de Teams, llamadas, correo y plataforma web; resolución y/o escalamiento.</li>
              <li>Documentación y seguimiento detallado de casos en la herramienta de gestión.</li>
              <li>Alistamiento y entrega de equipos para asignacion</li>
              <li>Instalación de aplicaciones corporativas.</li>
            </ul>

            <h3>Nexa BPO — Mesa de servicio · Monitoreo</h3>
            <div>Bogotá · Noviembre 2023 – Abril 2024</div>
            <ul>
              <li>Soporte a usuarios por chat de la empresa y escritorios remotos.</li>
              <li>mantenimiento de equipos del área encargada.</li>
              <li>monitoreo de los diferentes elementos de la infraestructura tecnológica de la empresa</li>
              <li>Manejo de Active Directory en Windows 10.</li>
            </ul>
          </section>

          <section>
            <h2>Formación académica</h2>

            <h3>Tecnólogo en análisis y desarrollo de software · SENA</h3>
            <div>Bogotá · 2024 (En formación)</div>

            <h3>Técnico en sistemas · SENA</h3>
            <div>Bogotá · 2023</div>

            <h3>Configuración de SO GNU/Linux Server · SENA</h3>
            <div>Bogotá · 2023</div>

            <h3>Bachiller académico · IED Pablo De Tarso</h3>
            <div>Bogotá · 2021</div>
          </section>

          <section className="grid-1">
            <h2>Referencias</h2>

            <h3>Laborales</h3>
            <ul>
              <li>Stefanini LATAM — Digital Service Manager: Fernando Sanchez · Tel: +57 302 287 7301</li>
              <li>Nexa BPO — Líder tecnico: Hermilo Alejandro Quiroga · Tel: +57 310 866 4329</li>
            </ul>

            <h3>Personales</h3>
            <ul>
              <li>Luz Adriana Delgado Sabogal — Mamá · Tel: +57 313 833 5476</li>
              <li>Santiago Quinquevedo Cruz — Amigo · Tel: +57 302 601 7194</li>
            </ul>
          </section>
        </main>

        <footer>
          © 2025 · Hoja de vida generada para Edwin Santiago Castañeda Delgado.
        </footer>
      </div>
    </div>
  )
}
