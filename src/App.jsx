import './App.css'

const MAP_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=-65.4148%2C-24.7862%2C-65.4068%2C-24.7795&layer=mapnik&marker=-24.7825%2C-65.4105'

function App() {
  return (
    <div className="lienzo">
      <header className="encabezado">
        <div className="fila-superior">
          <span className="sello">TP React · Grupo 2</span>
          <span className="coords">-24.7825, -65.4105</span>
        </div>
        <h1>Plaza 9 de Julio</h1>
        <p className="subtitulo">Salta capital — entrega de cátedra</p>
      </header>

      <main className="marco-mapa">
        <div className="barra-ventana">
          <span className="punto" />
          <span className="punto" />
          <span className="punto" />
          <span className="etiqueta-barra">mapa_centro.html</span>
        </div>

        <div className="contenedor-iframe">
          <iframe
            title="Mapa de la Plaza 9 de Julio, Salta"
            src={MAP_EMBED_URL}
            loading="lazy"
          />
        </div>

        <div className="pie-mapa">
          <span>Mitre / Caseros / España / Zuviría</span>
          <a
            href="https://www.openstreetmap.org/?mlat=-24.7825&mlon=-65.4105#map=17/-24.7825/-65.4105"
            target="_blank"
            rel="noreferrer"
          >
            Ver más grande ↗
          </a>
        </div>
      </main>
    </div>
  )
}

export default App