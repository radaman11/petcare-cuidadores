import { useState } from 'react';
import { fetchCuidadores } from './services/cuidadoresService';
import TablaCuidadores from './components/TablaCuidadores';
import ModalRegistro from './components/ModalRegistro';
import './App.css';

const DISPONIBILIDAD_OPCIONES = [
  '24/7 todos los días','Fines de semana 24/7','Lunes a viernes',
  'Solo fines de semana','Tardes y noches','A convenir',
];
const TAMAÑOS_OPCIONES = [
  'Pequeño (hasta 10 kg)','Mediano (10 a 25 kg)',
  'Grande (más de 25 kg)','Todos los tamaños',
];
const ACTIVIDAD_OPCIONES = ['Bajo','Moderado','Alto','Muy alto'];

/* ── Husky SVG ilustración ── */
function HuskyIlustration() {
  return (
    <svg viewBox="0 0 320 380" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="husky-hero-svg">
      {/* blob de fondo */}
      <ellipse cx="175" cy="230" rx="130" ry="140" fill="#ffe8d6" opacity="0.9"/>
      <ellipse cx="160" cy="210" rx="110" ry="125" fill="#ffd4b8" opacity="0.6"/>

      {/* cuerpo */}
      <ellipse cx="168" cy="295" rx="85" ry="68" fill="#e8e8e8"/>
      {/* pecho blanco */}
      <ellipse cx="155" cy="285" rx="45" ry="52" fill="#f5f5f5"/>

      {/* cuello */}
      <path d="M130,228 C125,215 128,200 140,192 C152,184 168,186 174,198 C180,210 176,226 165,232 C154,238 135,240 130,228 Z" fill="#c8c8c8"/>
      {/* cuello blanco interior */}
      <path d="M138,228 C135,218 138,206 148,200 C156,195 166,197 170,207 C174,217 170,228 162,232 C154,236 141,237 138,228 Z" fill="#f0f0f0"/>

      {/* cabeza */}
      <ellipse cx="152" cy="168" rx="58" ry="54" fill="#c8c8c8"/>
      {/* frente blanca */}
      <ellipse cx="148" cy="175" rx="38" ry="34" fill="#f0f0f0"/>

      {/* oreja izquierda */}
      <path d="M102,142 C96,120 100,98 112,88 C118,84 126,86 128,96 C130,106 124,124 118,138 Z" fill="#b0b0b0"/>
      <path d="M108,138 C104,120 108,102 116,94 C120,90 124,92 125,100 C126,108 122,124 116,136 Z" fill="#e8c4a0"/>

      {/* oreja derecha */}
      <path d="M178,138 C184,116 182,94 170,86 C164,82 156,85 155,95 C154,105 160,122 168,136 Z" fill="#b0b0b0"/>
      <path d="M172,134 C177,114 175,96 165,90 C161,87 157,90 157,98 C157,106 162,122 168,133 Z" fill="#e8c4a0"/>

      {/* máscara oscura ojos */}
      <path d="M108,158 C112,148 124,144 136,148 C140,150 140,158 136,163 C128,168 112,166 108,158 Z" fill="#888"/>
      <path d="M166,152 C172,144 184,144 190,152 C193,158 190,165 183,167 C175,169 163,164 166,152 Z" fill="#888"/>

      {/* ojos */}
      <ellipse cx="124" cy="157" rx="10" ry="10" fill="#1a6b9a"/>
      <ellipse cx="178" cy="157" rx="10" ry="10" fill="#1a6b9a"/>
      <ellipse cx="124" cy="157" rx="6" ry="6" fill="#0d3d5c"/>
      <ellipse cx="178" cy="157" rx="6" ry="6" fill="#0d3d5c"/>
      <circle cx="127" cy="154" r="3" fill="#fff"/>
      <circle cx="181" cy="154" r="3" fill="#fff"/>
      <circle cx="121" cy="161" r="1.5" fill="#fff" opacity="0.6"/>
      <circle cx="175" cy="161" r="1.5" fill="#fff" opacity="0.6"/>

      {/* nariz */}
      <ellipse cx="152" cy="186" rx="12" ry="8" fill="#2d2d2d"/>
      <ellipse cx="149" cy="184" rx="4" ry="2.5" fill="#555" opacity="0.5"/>

      {/* boca */}
      <path d="M144,194 C148,200 156,200 160,194" stroke="#aaa" strokeWidth="1.5" fill="none"/>
      <path d="M152,194 L152,200" stroke="#aaa" strokeWidth="1.5"/>

      {/* bigotes */}
      <line x1="130" y1="190" x2="108" y2="186" stroke="#888" strokeWidth="1" opacity="0.6"/>
      <line x1="130" y1="194" x2="106" y2="192" stroke="#888" strokeWidth="1" opacity="0.6"/>
      <line x1="174" y1="190" x2="196" y2="186" stroke="#888" strokeWidth="1" opacity="0.6"/>
      <line x1="174" y1="194" x2="198" y2="192" stroke="#888" strokeWidth="1" opacity="0.6"/>

      {/* pañoleta azul */}
      <path d="M108,248 C120,240 190,240 200,248 C210,256 192,290 152,296 C112,302 96,260 108,248 Z" fill="#2563eb"/>
      {/* patrón huellas en pañoleta */}
      <circle cx="135" cy="268" r="5" fill="#93c5fd" opacity="0.7"/>
      <circle cx="132" cy="261" r="2.5" fill="#93c5fd" opacity="0.7"/>
      <circle cx="137" cy="260" r="2.5" fill="#93c5fd" opacity="0.7"/>
      <circle cx="128" cy="263" r="2" fill="#93c5fd" opacity="0.7"/>
      <circle cx="160" cy="275" r="5" fill="#93c5fd" opacity="0.7"/>
      <circle cx="157" cy="268" r="2.5" fill="#93c5fd" opacity="0.7"/>
      <circle cx="162" cy="267" r="2.5" fill="#93c5fd" opacity="0.7"/>
      <circle cx="153" cy="270" r="2" fill="#93c5fd" opacity="0.7"/>
      <circle cx="182" cy="263" r="4" fill="#93c5fd" opacity="0.7"/>
      <circle cx="179" cy="257" r="2" fill="#93c5fd" opacity="0.7"/>
      <circle cx="184" cy="256" r="2" fill="#93c5fd" opacity="0.7"/>
      {/* hueso en pañoleta */}
      <rect x="145" y="256" width="14" height="4" rx="2" fill="#bfdbfe" opacity="0.8"/>
      <circle cx="145" cy="258" r="3" fill="#bfdbfe" opacity="0.8"/>
      <circle cx="159" cy="258" r="3" fill="#bfdbfe" opacity="0.8"/>

      {/* patas delanteras */}
      <path d="M118,320 C112,318 106,330 108,345 C110,355 118,358 124,352 C130,346 128,332 122,322 Z" fill="#c8c8c8"/>
      <path d="M178,322 C172,320 168,332 170,347 C172,357 180,360 186,354 C192,348 190,334 184,324 Z" fill="#c8c8c8"/>

      {/* dedos patas */}
      <path d="M110,348 C108,353 112,358 116,356 C120,354 120,348 116,346 Z" fill="#b8b8b8"/>
      <path d="M118,350 C116,356 120,360 124,358 C128,356 128,350 124,348 Z" fill="#b8b8b8"/>
      <path d="M172,350 C170,355 174,360 178,358 C182,356 182,350 178,348 Z" fill="#b8b8b8"/>
      <path d="M180,352 C178,357 182,362 186,360 C190,358 190,352 186,350 Z" fill="#b8b8b8"/>

      {/* cola enroscada */}
      <path d="M242,240 C268,222 282,196 272,172 C264,152 244,148 232,160 C222,170 224,190 234,204 C242,216 250,228 244,240 Z" fill="#c0c0c0"/>
      <path d="M246,236 C268,220 278,196 270,175 C263,157 246,154 236,164 C228,172 230,190 238,202 C246,214 252,226 246,236 Z" fill="#d8d8d8"/>

      {/* destellos decorativos */}
      <text x="258" y="148" fontSize="22" fill="#ff8c42" opacity="0.8">✦</text>
      <text x="82" y="120" fontSize="16" fill="#ff8c42" opacity="0.6">✦</text>
      <path d="M272,165 L278,159 M275,162 L269,162" stroke="#ff8c42" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
      <path d="M82,145 L87,140 M84.5,142.5 L79.5,142.5" stroke="#ff8c42" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>

      {/* corazón decorativo */}
      <path d="M68,180 C68,174 74,170 80,174 C86,170 92,174 92,180 C92,186 80,196 80,196 C80,196 68,186 68,180 Z" fill="#ff8c42" opacity="0.5"/>
    </svg>
  );
}

export default function App() {
  const [todosLosCuidadores, setTodosLosCuidadores] = useState([]);
  const [cuidadoresFiltrados, setCuidadoresFiltrados] = useState([]);
  const [ciudad, setCiudad] = useState('');
  const [disponibilidad, setDisponibilidad] = useState('');
  const [tamaño, setTamaño] = useState('');
  const [actividad, setActividad] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [consultado, setConsultado] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  const aplicarFiltros = (lista, fCiudad, fDisp, fTamaño, fActividad) => {
    return lista.filter((c) => {
      const okCiudad    = !fCiudad.trim()   || c.ciudad.toLowerCase().includes(fCiudad.trim().toLowerCase());
      const okDisp      = !fDisp             || c.disponibilidad === fDisp;
      const okTamaño    = !fTamaño           || c.tamañosAceptados === fTamaño || c.tamañosAceptados === 'Todos los tamaños';
      const okActividad = !fActividad        || c.nivelActividad === fActividad;
      return okCiudad && okDisp && okTamaño && okActividad;
    });
  };

  const handleConsultar = async () => {
    setCargando(true); setError(null); setConsultado(false);
    try {
      const { cuidadores: data } = await fetchCuidadores();
      setTodosLosCuidadores(data);
      setCuidadoresFiltrados(aplicarFiltros(data, ciudad, disponibilidad, tamaño, actividad));
      setConsultado(true);
    } catch (err) {
      setError(err.message || 'Error desconocido.');
    } finally {
      setCargando(false);
    }
  };

  const recalcular = (fCiudad, fDisp, fTamaño, fActividad) => {
    if (consultado) setCuidadoresFiltrados(aplicarFiltros(todosLosCuidadores, fCiudad, fDisp, fTamaño, fActividad));
  };

  const handleLimpiar = () => {
    setCiudad(''); setDisponibilidad(''); setTamaño(''); setActividad('');
    if (consultado) setCuidadoresFiltrados(todosLosCuidadores);
  };

  const handleRegistrado = (nuevo) => {
    const lista = [...todosLosCuidadores, nuevo];
    setTodosLosCuidadores(lista);
    setCuidadoresFiltrados(aplicarFiltros(lista, ciudad, disponibilidad, tamaño, actividad));
    setConsultado(true);
  };

  const count = cuidadoresFiltrados.length;
  const hayFiltros = ciudad.trim() || disponibilidad || tamaño || actividad;

  return (
    <div className="app-container">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-text">
          <div className="hero-badge">🐾 Una Huella en Común</div>
          <h1 className="hero-title">
            Tu mascota siempre<br/>
            en las <span className="hero-highlight">mejores manos</span>
          </h1>
          <p className="hero-subtitle">
            Encuentra cuidadores de confianza, con amor<br/>
            y experiencia para tu perro.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={handleConsultar} disabled={cargando}>
              {cargando ? <><span className="spinner"/> Buscando...</> : '🔍 Buscar cuidador →'}
            </button>
            <button className="btn-hero-secondary" onClick={() => setMostrarModal(true)}>
              ✚ Registrarme como cuidador
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-icon">🛡️</span>
              <span>Cuidadores<br/><strong>verificados</strong></span>
            </div>
            <div className="hero-stat-divider"/>
            <div className="hero-stat">
              <span className="hero-stat-icon">❤️</span>
              <span>Amor por<br/><strong>los animales</strong></span>
            </div>
            <div className="hero-stat-divider"/>
            <div className="hero-stat">
              <span className="hero-stat-icon">⚡</span>
              <span>Contacto<br/><strong>directo</strong></span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <HuskyIlustration />
        </div>
      </section>

      {/* ── BUSCADOR ── */}
      <main>
        <section className="search-panel" aria-label="Filtrar cuidadores">
          <p className="search-panel-title">🔍 Filtrar cuidadores</p>
          <div className="filtro-grid">
            <div className="input-wrapper">
              <label htmlFor="ciudad-input" className="input-label">📍 Ciudad</label>
              <div className="input-inner">
                <input id="ciudad-input" type="text" className="input-field"
                  placeholder="Ej: Pereira, Bogotá..." value={ciudad}
                  onChange={(e) => { setCiudad(e.target.value); recalcular(e.target.value, disponibilidad, tamaño, actividad); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleConsultar()}/>
                {ciudad && <button className="btn-clear-input" onClick={() => { setCiudad(''); recalcular('', disponibilidad, tamaño, actividad); }}>✕</button>}
              </div>
            </div>
            <div className="input-wrapper">
              <label htmlFor="disp-select" className="input-label">🕐 Disponibilidad</label>
              <select id="disp-select" className="input-field" value={disponibilidad}
                onChange={(e) => { setDisponibilidad(e.target.value); recalcular(ciudad, e.target.value, tamaño, actividad); }}>
                <option value="">Todas</option>
                {DISPONIBILIDAD_OPCIONES.map((op) => <option key={op} value={op}>{op}</option>)}
              </select>
            </div>
            <div className="input-wrapper">
              <label htmlFor="tamaño-select" className="input-label">📏 Tamaño del perro</label>
              <select id="tamaño-select" className="input-field" value={tamaño}
                onChange={(e) => { setTamaño(e.target.value); recalcular(ciudad, disponibilidad, e.target.value, actividad); }}>
                <option value="">Todos los tamaños</option>
                {TAMAÑOS_OPCIONES.map((op) => <option key={op} value={op}>{op}</option>)}
              </select>
            </div>
            <div className="input-wrapper">
              <label htmlFor="actividad-select" className="input-label">⚡ Nivel de actividad</label>
              <select id="actividad-select" className="input-field" value={actividad}
                onChange={(e) => { setActividad(e.target.value); recalcular(ciudad, disponibilidad, tamaño, e.target.value); }}>
                <option value="">Cualquier nivel</option>
                {ACTIVIDAD_OPCIONES.map((op) => <option key={op} value={op}>{op}</option>)}
              </select>
            </div>
          </div>
          <div className="filtro-acciones" style={{ marginTop: '1rem' }}>
            <button className="btn-consultar" onClick={handleConsultar} disabled={cargando}>
              {cargando ? <><span className="spinner"/> Buscando...</> : '🐶 Buscar cuidadores'}
            </button>
            {hayFiltros && <button className="btn-limpiar-todo" onClick={handleLimpiar}>✕ Limpiar filtros</button>}
            <button className="btn-registrar-header" onClick={() => setMostrarModal(true)}>✚ Registrarme</button>
          </div>
          {consultado && (
            <div className="resultados-bar">
              <span className="badge-count">
                {count} {count === 1 ? 'cuidador encontrado' : 'cuidadores encontrados'}
                {hayFiltros && <span className="badge-filtro"> · con filtros activos</span>}
              </span>
              {hayFiltros && <button className="link-limpiar" onClick={handleLimpiar}>Ver todos</button>}
            </div>
          )}
        </section>

        {error && <div className="alert-error" role="alert"><strong>Error:</strong> {error}</div>}
        {consultado && !error && <TablaCuidadores cuidadores={cuidadoresFiltrados} />}
        {!consultado && !error && !cargando && (
          <div className="estado-inicial">
            <span className="estado-inicial-icon">🦮</span>
            <p>Usa los filtros y presiona <strong>Buscar cuidadores</strong>, o deja todo vacío para ver todos.</p>
            <p className="estado-inicial-registro">
              ¿Quieres cuidar mascotas?{' '}
              <button className="link-registro" onClick={() => setMostrarModal(true)}>Regístrate aquí</button>
            </p>
          </div>
        )}
      </main>

      {mostrarModal && (
        <ModalRegistro
          onClose={() => setMostrarModal(false)}
          onRegistrado={(nuevo) => { handleRegistrado(nuevo); setMostrarModal(false); }}
        />
      )}
    </div>
  );
}
