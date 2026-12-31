import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, HeartHandshake, MessageCircle, Pause, Volume2, X, WifiOff } from 'lucide-react';
import { readings } from './data/readings';
import './styles.css';

const APP_URL = 'https://kelphos-arkana.github.io/Un-momento-con-dios/';
const SHARE_MESSAGE = '🙏 Te comparto Un momento con Dios, un espacio sencillo para acercarnos a la Palabra del Señor. Que Dios te bendiga. ❤️';
const firstReading = readings[0];

function getReadingText(reading) {
  return reading.sections.map(section =>
    section.title + '. ' + section.verses.map(([number, text]) => `Versículo ${number}. ${text}`).join(' ')
  ).join(' ');
}

function App() {
  const [modal, setModal] = useState('');
  const [selectedReadingId, setSelectedReadingId] = useState(firstReading.id);
  const activeReading = readings.find((reading) => reading.id === selectedReadingId) || firstReading;
  const [online, setOnline] = useState(navigator.onLine);
  const [playing, setPlaying] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const dialogRef = useRef(null);
  const today = useMemo(() => new Intl.DateTimeFormat('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(new Date()), []);

  useEffect(() => {
    const onlineHandler = () => setOnline(true);
    const offlineHandler = () => setOnline(false);
    const installHandler = (event) => { event.preventDefault(); setInstallPrompt(event); };
    const installedHandler = () => { setInstalled(true); setInstallPrompt(null); };
    window.addEventListener('online', onlineHandler);
    window.addEventListener('offline', offlineHandler);
    window.addEventListener('beforeinstallprompt', installHandler);
    window.addEventListener('appinstalled', installedHandler);
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
    }
    return () => {
      window.removeEventListener('online', onlineHandler);
      window.removeEventListener('offline', offlineHandler);
      window.removeEventListener('beforeinstallprompt', installHandler);
      window.removeEventListener('appinstalled', installedHandler);
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (!modal) return;
    const previouslyFocused = document.activeElement;
    dialogRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setModal(''); return; }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) { event.preventDefault(); dialogRef.current.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [modal]);

  function speakReading() {
    if (!('speechSynthesis' in window)) { setModal('audio'); return; }
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setPlaying(true);
      return;
    }
    if (playing) {
      window.speechSynthesis.pause();
      setPlaying(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(
      `${activeReading.book}, ${activeReading.chapter}. ${getReadingText(activeReading)}`
    );
    utterance.lang = 'es-MX';
    utterance.rate = 0.88;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setPlaying(true);
  }

  async function shareApp() {
    const text = `${SHARE_MESSAGE}\\n${APP_URL}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Un momento con Dios', text: SHARE_MESSAGE, url: APP_URL }); return; }
      catch (error) { if (error?.name === 'AbortError') return; }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  async function installApp() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  return (
    <main className="page">
      <section className="app-shell" aria-label="Un momento con Dios">
        <header className="brand">
          <div className="brand-mark" aria-hidden="true">✝</div>
          <h1>Un momento con Dios</h1>
          <p>Un espacio de paz para tu día</p>
        </header>

        {!online && <div className="connection-note" role="status"><WifiOff size={18} /> Estás sin conexión. La lectura disponible sigue funcionando.</div>}

        <div className="hero-art" role="img" aria-label="Una cruz iluminada por una luz cálida">
          <div className="sun-glow" />
          <div className="cross">✝</div>
          <div className="hero-caption">“Tu palabra es luz para mi camino”</div>
        </div>

        <section className="reading-heading" aria-labelledby="reading-title">
          <span className="eyebrow">UN MOMENTO DE FE</span>
          <h2 id="reading-title">Una lectura del Evangelio</h2>
          <p className="date">{today}</p>
        </section>

        <section className="preparation-card" aria-live="polite">
          <span className="preparation-icon" aria-hidden="true">📖</span>
          <div>
            <h3>{firstReading.book}</h3>
            <p>{firstReading.title}. {firstReading.reference}. Una selección para comenzar nuestro recorrido por los Evangelios.</p>
          </div>
        </section>

        <div className="actions">
          <button className="action-button listen" onClick={speakReading} aria-pressed={playing}>
            {playing ? <Pause size={29} /> : <Volume2 size={30} />}
            <span>{playing ? 'PAUSAR LECTURA' : 'ESCUCHAR EL EVANGELIO'}</span>
          </button>
          <button className="action-button read" onClick={() => setModal('reading')}>
            <BookOpen size={29} />
            <span>LEER EL EVANGELIO</span>
          </button>
          <button className="action-button share" onClick={shareApp}>
            <MessageCircle size={29} />
            <span>COMPARTE LA PALABRA DEL SEÑOR</span>
            <small>Envía esta aplicación por WhatsApp</small>
          </button>
          <button className="action-button donate" onClick={() => setModal('donate')}>
            <HeartHandshake size={30} />
            <span>DAR UNA LIMOSNA</span>
          </button>
          {installPrompt && !installed && <button className="action-button install" onClick={installApp}><span>INSTALAR LA APLICACIÓN</span></button>}
        </div>

        <footer>Que la paz del Señor esté contigo.</footer>
        <p className="version">Versión de prueba · Gratuita y sin anuncios</p>
      </section>

      {modal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(''); }}>
          <section className={`modal ${modal === 'reading' ? 'reading-modal' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={dialogRef}>
            <button className="close" onClick={() => setModal('')} aria-label="Cerrar ventana"><X /></button>
            {modal === 'reading' && <>
              <span className="eyebrow">LECTURA DEL EVANGELIO</span>
              <h2 id="modal-title">{activeReading.book}</h2>
              <label className="reading-picker-label" htmlFor="reading-picker">Selecciona una lectura</label>
              <select id="reading-picker" className="reading-picker" value={selectedReadingId} onChange={(event) => { window.speechSynthesis?.cancel(); setPlaying(false); setSelectedReadingId(event.target.value); }}>
                {readings.map((reading) => <option key={reading.id} value={reading.id}>{reading.chapter} · {reading.title}</option>)}
              </select>
              <h3 className="reading-subtitle">{activeReading.chapter}: {activeReading.title}</h3>
              <p className="reading-reference">{activeReading.reference}</p>
              <div className="scripture-content">
                {activeReading.sections.map((section) => (
                  <section className="scripture-section" key={section.title}>
                    <h3>{section.title}</h3>
                    {section.verses.map(([number, text]) => (
                      <p className="scripture-verse" key={number}><sup>{number}</sup> {text}</p>
                    ))}
                  </section>
                ))}
              </div>
              <p className="source-note">Texto de referencia: Biblia de Scío de San Miguel (edición histórica). Adaptación propia al español actual. No es el leccionario litúrgico oficial.</p>
            </>}
            {modal === 'donate' && <>
              <span className="eyebrow">GRACIAS POR TU GENEROSIDAD</span>
              <h2 id="modal-title">Dar una limosna</h2>
              <p className="reading-text">Las aportaciones serán completamente voluntarias. Estamos definiendo una forma segura y transparente de recibirlas y explicar claramente su destino.</p>
              <p className="notice">Por ahora no se solicita ni procesa ningún pago. La aplicación seguirá siendo gratuita y sin anuncios.</p>
            </>}
            {modal === 'audio' && <>
              <h2 id="modal-title">Audio no disponible</h2>
              <p className="reading-text">Este dispositivo no permite reproducir voz desde el navegador. Puedes continuar usando la lectura en pantalla.</p>
            </>}
            <button className="modal-ok" onClick={() => setModal('')}>ENTENDIDO</button>
          </section>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);