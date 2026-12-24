import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  FaInstagram,
  FaGithub,
  FaDesktop,
  FaKeyboard,
  FaVolumeUp,
  FaClipboard,
  FaEyeSlash,
  FaNetworkWired,
  FaDownload,
  FaTools,
  FaChevronDown,
  FaChevronUp,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaCheckCircle,
  FaPlayCircle
} from 'react-icons/fa';
import './Flow.css';
import FlowFavicon from './assets/FlowFavicon.ico';
import FlowLogo from './assets/FlowIcon.png';

const FLOW_REPO_URL = "https://github.com/RafaelParoni/Flow";

const translations = {
  pt: {
    heroTitle: "Flow",
    heroSub: "Use o mesmo mouse, teclado, som e copiar/colar em vários computadores pela mesma rede.",
    heroDesc: "O Flow conecta seus computadores e notebooks Windows na mesma rede Wi-Fi ou cabo. Com ele, você controla vários PCs usando apenas um mouse e teclado — passando o cursor de uma tela para outra como se fossem monitores ligados no mesmo computador — além de ouvir o áudio deles no seu PC principal e copiar e colar textos, imagens e arquivos entre todas as máquinas.",
    featuresTitle: "🌟 Funcionalidades",
    navDownload: "Download",
    navFeatures: "Recursos",
    features: [
      {
        icon: <FaDesktop />,
        title: "Mouse e Teclado Compartilhados",
        desc: "Use o mesmo mouse e teclado em vários computadores ao mesmo tempo. Basta mover o cursor de uma tela para outra como se fossem monitores extras."
      },
      {
        icon: <FaKeyboard />,
        title: "Atalhos Rápidos",
        desc: "Crie atalhos no teclado ou no mouse para pular direto para outro computador, travar o cursor em uma tela ou acionar comandos."
      },
      {
        icon: <FaVolumeUp />,
        title: "Áudio em Tempo Real",
        desc: "Ouça o som dos outros computadores diretamente nas caixas de som ou fone do seu PC principal, com controle de volume e botão de silenciar para cada um."
      },
      {
        icon: <FaClipboard />,
        title: "Copiar e Colar entre PCs",
        desc: "Tudo o que você copiar (Ctrl+C) em um computador — textos, imagens, arquivos ou pastas — pode ser colado diretamente nos outros PCs conectados."
      },
      {
        icon: <FaEyeSlash />,
        title: "Roda em Segundo Plano",
        desc: "Fica escondido perto do relógio do Windows sem atrapalhar sua barra de tarefas, e pode iniciar automaticamente quando você liga o computador."
      },
      {
        icon: <FaNetworkWired />,
        title: "Vários PCs na Mesma Rede",
        desc: "Conecte quantos computadores ou notebooks quiser na mesma rede Wi-Fi ou cabo e organize a posição das telas do jeito que preferir."
      }
    ],
    note: "⚠️ Nota: Todos os computadores precisam estar conectados na mesma rede (Wi-Fi ou cabo) para se comunicarem.",
    downloadBtn: "Baixar Agora",
    featuresBtn: "Ver Recursos",
    downloadTitle: "Pronto para conectar seus PCs?",
    downloadDesc: "Baixe o instalador e instale no computador principal (onde ficam seu mouse, teclado e som) e nos outros computadores que deseja controlar.",
    downloading: "Baixando...",
    latestVersion: "Download",
    downloadWithoutGuide: "Download sem guia",
    guideBadge: "Guia Rápido de Instalação",
    guideStepLabel: "Passo",
    guideOfLabel: "de",
    guidePrev: "Anterior",
    guideNext: "Próximo",
    guideExit: "Sair",
    guideSlides: [
      {
        title: "1. Instale nos seus computadores",
        desc: "Seu download já começou! Execute o instalador (Flow-Setup.exe) no computador principal e também nos outros PCs ou notebooks que você deseja conectar.",
        tip: "Dica: Se o Windows Defender mostrar um aviso de proteção, clique em 'Mais informações' e depois em 'Executar assim mesmo'."
      },
      {
        title: "2. Inicie o PC principal (Host)",
        desc: "No computador onde ficam ligados o seu mouse, teclado e caixas de som, abra o Flow, selecione o modo Host e clique em Iniciar.",
        tip: "Anote ou copie o número de IP que aparece na tela do Host — você vai precisar dele no próximo passo."
      },
      {
        title: "3. Conecte os outros PCs (Clientes)",
        desc: "Nos outros computadores ou notebooks, abra o Flow, selecione o modo Cliente, digite o IP do computador principal e clique em Iniciar.",
        tip: "Certifique-se de que todos os computadores estão na mesma rede Wi-Fi ou cabo."
      },
      {
        title: "4. Pronto! Tudo funcionando",
        desc: "Agora é só mover o mouse até a borda da tela para controlar o outro computador! Você também pode copiar e colar entre eles e ouvir o áudio no PC principal.",
        tip: "No computador Host, clique em 'Configuração do servidor' para escolher a posição de cada tela, ajustar volumes ou criar atalhos."
      }
    ],
    versionPrefix: "Versão",
    mbText: "MB",
    mobileWarning: "⚠️ Nota: O Flow é um programa para computadores Windows e não funciona em celulares. Acesse por um PC para baixar.",
    faqTitle: "Dúvidas Frequentes",
    faqItems: [
      {
        title: "O mouse, teclado ou áudio ficam com atraso?",
        desc: "Não. Como tudo funciona direto na sua rede local (Wi-Fi ou cabo) sem passar pela internet, a resposta do mouse, teclado e som é praticamente instantânea."
      },
      {
        title: "O Windows Defender está bloqueando a instalação?",
        desc: <>O Windows pode mostrar um aviso de segurança ao abrir o instalador porque o programa não possui uma assinatura digital paga. Ele é 100% seguro e de código aberto — qualquer pessoa pode <a href={FLOW_REPO_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#06B6D4', textDecoration: 'underline' }}>ver o código fonte</a>. Basta clicar em 'Mais informações' e depois em 'Executar assim mesmo'.</>
      },
      {
        title: "O som de outro computador não está saindo ou o cursor sumiu?",
        desc: <>Se você estiver usando um computador sem mouse conectado, o Flow ajusta o Windows automaticamente para manter a setinha do mouse visível. Já para o áudio funcionar, o outro computador precisa ter uma saída de som ativa (caso não tenha, você pode criar uma virtual gratuita com o <a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener noreferrer" style={{ color: '#06B6D4', textDecoration: 'underline' }}>VB-CABLE</a> e reiniciar o programa).</>
      }
    ]
  },
  en: {
    heroTitle: "Flow",
    heroSub: "Use the same mouse, keyboard, audio, and copy/paste across multiple computers on the same network.",
    heroDesc: "Flow connects your Windows PCs and laptops over the same Wi-Fi or wired network. Control multiple computers with a single mouse and keyboard — moving the cursor from one screen to another as if they were extra monitors — while listening to their audio on your main PC and copying and pasting text, images, and files between them.",
    featuresTitle: "🌟 Features",
    navDownload: "Download",
    navFeatures: "Features",
    features: [
      {
        icon: <FaDesktop />,
        title: "Shared Mouse & Keyboard",
        desc: "Use the same mouse and keyboard on multiple computers at once. Just move your cursor from one screen to another like extra monitors."
      },
      {
        icon: <FaKeyboard />,
        title: "Quick Shortcuts",
        desc: "Create keyboard or mouse shortcuts to jump straight to another computer, lock the cursor on a screen, or trigger quick actions."
      },
      {
        icon: <FaVolumeUp />,
        title: "Real-Time Audio",
        desc: "Listen to the sound from your other computers directly on your main PC's speakers or headphones, with individual volume and mute controls."
      },
      {
        icon: <FaClipboard />,
        title: "Copy & Paste Across PCs",
        desc: "Anything you copy (Ctrl+C) on one computer — text, images, files, or folders — can be pasted directly onto any other connected PC."
      },
      {
        icon: <FaEyeSlash />,
        title: "Runs in the Background",
        desc: "Stays tucked away near the Windows clock without cluttering your taskbar, and can start automatically when you turn on your PC."
      },
      {
        icon: <FaNetworkWired />,
        title: "Multiple PCs on One Network",
        desc: "Connect as many desktops or laptops as you want on the same Wi-Fi or wired network and arrange your screen layout however you like."
      }
    ],
    note: "⚠️ Note: All computers must be connected to the same local network (Wi-Fi or cable) to communicate with each other.",
    downloadBtn: "Download Now",
    featuresBtn: "View Features",
    downloadTitle: "Ready to connect your PCs?",
    downloadDesc: "Download the installer and install it on your main computer (with your mouse, keyboard, and speakers) and on the other computers you want to control.",
    downloading: "Downloading...",
    latestVersion: "Download",
    downloadWithoutGuide: "Download without guide",
    guideBadge: "Quick Setup Guide",
    guideStepLabel: "Step",
    guideOfLabel: "of",
    guidePrev: "Previous",
    guideNext: "Next",
    guideExit: "Exit",
    guideSlides: [
      {
        title: "1. Install on your computers",
        desc: "Your download has started! Run the installer (Flow-Setup.exe) on your main computer and on the other PCs or laptops you want to connect.",
        tip: "Tip: If Windows Defender shows a protection warning, click 'More info' and then 'Run anyway'."
      },
      {
        title: "2. Start your main PC (Host)",
        desc: "On the computer where your mouse, keyboard, and speakers are plugged in, open Flow, select Host mode, and click Start.",
        tip: "Note or copy the IP number shown on the Host screen — you'll need it in the next step."
      },
      {
        title: "3. Connect the other PCs (Clients)",
        desc: "On your other computers or laptops, open Flow, select Client mode, enter the main PC's IP, and click Start.",
        tip: "Make sure all computers are connected to the same Wi-Fi or wired network."
      },
      {
        title: "4. Done! Everything is ready",
        desc: "Just move your mouse to the edge of the screen to control the other computer! You can also copy and paste between them and listen to their audio on your main PC.",
        tip: "On the Host computer, click 'Server Settings' to arrange where each screen sits, adjust volumes, or create shortcuts."
      }
    ],
    versionPrefix: "Version",
    mbText: "MB",
    mobileWarning: "⚠️ Note: Flow is a Windows desktop program and is not compatible with mobile phones. Visit this page from a PC to download.",
    faqTitle: "Frequently Asked Questions",
    faqItems: [
      {
        title: "Is there noticeable delay with the mouse, keyboard, or audio?",
        desc: "No. Because everything runs directly over your local network (Wi-Fi or cable) without going through the internet, mouse, keyboard, and audio response is nearly instant."
      },
      {
        title: "Windows Defender is blocking the installation?",
        desc: <>Windows may show a security warning when opening the installer because the app does not have a paid digital signature. It is 100% safe and open-source — anyone can <a href={FLOW_REPO_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#06B6D4', textDecoration: 'underline' }}>inspect the source code</a>. Just click 'More info' and then 'Run anyway'.</>
      },
      {
        title: "Audio isn't playing or the cursor disappeared on another PC?",
        desc: <>If a PC doesn't have a physical mouse plugged in, Flow automatically adjusts Windows so the mouse pointer stays visible. For audio to work, the other PC needs an active audio output (if it doesn't have one, you can create a free virtual output with <a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener noreferrer" style={{ color: '#06B6D4', textDecoration: 'underline' }}>VB-CABLE</a> and restart the app).</>
      }
    ]
  },
  es: {
    heroTitle: "Flow",
    heroSub: "Usa el mismo ratón, teclado, sonido y copiar/pegar en varias computadoras dentro de la misma red.",
    heroDesc: "Flow conecta tus computadoras y laptops Windows en la misma red Wi-Fi o por cable. Controla varias PCs con un solo ratón y teclado — pasando el cursor de una pantalla a otra como si fueran monitores extra — mientras escuchas su audio en tu PC principal y copias y pegas textos, imágenes y archivos entre ellas.",
    featuresTitle: "🌟 Características",
    navDownload: "Download",
    navFeatures: "Características",
    features: [
      {
        icon: <FaDesktop />,
        title: "Ratón y Teclado Compartidos",
        desc: "Usa el mismo ratón y teclado en varias computadoras al mismo tiempo. Solo mueve el cursor de una pantalla a otra como si fueran monitores extra."
      },
      {
        icon: <FaKeyboard />,
        title: "Atajos Rápidos",
        desc: "Crea atajos en el teclado o ratón para saltar directo a otra computadora, bloquear el cursor en una pantalla o activar acciones rápidas."
      },
      {
        icon: <FaVolumeUp />,
        title: "Audio en Tiempo Real",
        desc: "Escucha el sonido de tus otras computadoras directamente en los altavoces o audífonos de tu PC principal, con control de volumen y silencio para cada una."
      },
      {
        icon: <FaClipboard />,
        title: "Copiar y Pegar entre PCs",
        desc: "Todo lo que copies (Ctrl+C) en una computadora — textos, imágenes, archivos o carpetas — se puede pegar directamente en las demás PCs conectadas."
      },
      {
        icon: <FaEyeSlash />,
        title: "Funciona en Segundo Plano",
        desc: "Se mantiene oculto cerca del reloj de Windows sin estorbar en tu barra de tareas, y puede iniciarse automáticamente al encender la computadora."
      },
      {
        icon: <FaNetworkWired />,
        title: "Varias PCs en la Misma Red",
        desc: "Conecta todas las computadoras o laptops que quieras en la misma red Wi-Fi o por cable y organiza la posición de las pantallas como prefieras."
      }
    ],
    note: "⚠️ Nota: Todas las computadoras deben estar conectadas a la misma red local (Wi-Fi o cable) para poder comunicarse.",
    downloadBtn: "Descargar Ahora",
    featuresBtn: "Ver Características",
    downloadTitle: "¿Listo para conectar tus PCs?",
    downloadDesc: "Descarga el instalador e instálalo en tu computadora principal (donde están tu ratón, teclado y sonido) y en las demás computadoras que quieras controlar.",
    downloading: "Descargando...",
    latestVersion: "Download",
    downloadWithoutGuide: "Descargar sin guía",
    guideBadge: "Guía Rápida de Instalación",
    guideStepLabel: "Paso",
    guideOfLabel: "de",
    guidePrev: "Anterior",
    guideNext: "Siguiente",
    guideExit: "Salir",
    guideSlides: [
      {
        title: "1. Instala en tus computadoras",
        desc: "¡Tu descarga ya comenzó! Ejecuta el instalador (Flow-Setup.exe) en tu computadora principal y también en las otras PCs o laptops que quieras conectar.",
        tip: "Consejo: Si Windows Defender muestra una advertencia de protección, haz clic en 'Más información' y luego en 'Ejecutar de todas formas'."
      },
      {
        title: "2. Inicia la PC principal (Host)",
        desc: "En la computadora donde están conectados tu ratón, teclado y altavoces, abre Flow, selecciona el modo Host y haz clic en Iniciar.",
        tip: "Anota o copia el número de IP que aparece en la pantalla del Host — lo necesitarás en el siguiente paso."
      },
      {
        title: "3. Conecta las otras PCs (Clientes)",
        desc: "En las demás computadoras o laptops, abre Flow, selecciona el modo Cliente, escribe la IP de la computadora principal y haz clic en Iniciar.",
        tip: "Asegúrate de que todas las computadoras estén en la misma red Wi-Fi o por cable."
      },
      {
        title: "4. ¡Listo! Todo funcionando",
        desc: "¡Solo mueve el ratón al borde de la pantalla para controlar la otra computadora! También puedes copiar y pegar entre ellas y escuchar su audio en la PC principal.",
        tip: "En la computadora Host, haz clic en 'Configuración del servidor' para organizar la posición de cada pantalla, ajustar volúmenes o crear atajos."
      }
    ],
    versionPrefix: "Versión",
    mbText: "MB",
    mobileWarning: "⚠️ Nota: Flow es un programa para computadoras Windows y no funciona en celulares. Entra desde una PC para descargar.",
    faqTitle: "Preguntas Frecuentes",
    faqItems: [
      {
        title: "¿El ratón, teclado o audio tienen retraso?",
        desc: "No. Como todo funciona directamente en tu red local (Wi-Fi o cable) sin pasar por internet, la respuesta del ratón, teclado y sonido es prácticamente instantánea."
      },
      {
        title: "¿Windows Defender bloquea la instalación?",
        desc: <>Windows puede mostrar una advertencia de seguridad al abrir el instalador porque el programa no tiene una firma digital de pago. Es 100% seguro y de código abierto — cualquiera puede <a href={FLOW_REPO_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#06B6D4', textDecoration: 'underline' }}>ver el código fuente</a>. Solo haz clic en 'Más información' y luego en 'Ejecutar de todas formas'.</>
      },
      {
        title: "¿No se escucha el audio o desapareció el cursor en otra PC?",
        desc: <>Si usas una computadora sin ratón conectado, Flow ajusta Windows automáticamente para mantener el puntero visible. Para que el audio funcione, la otra PC necesita una salida de sonido activa (si no tiene una, puedes crear una virtual gratuita con <a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener noreferrer" style={{ color: '#06B6D4', textDecoration: 'underline' }}>VB-CABLE</a> y reiniciar el programa).</>
      }
    ]
  }
};

export default function Flow() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('pt');
  const [release, setRelease] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [guideStep, setGuideStep] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const featureColors = [
    '#06B6D4', // Ciano
    '#3B82F6', // Azul
    '#10B981', // Verde
    '#F59E0B', // Laranja
    '#8B5CF6', // Roxo
    '#EC4899'  // Rosa
  ];

  useEffect(() => {
    const originalTitle = document.title;
    document.title = "Flow";

    const link = document.querySelector("link[rel~='icon']");
    const originalHref = link ? link.href : '';
    if (link) {
      link.href = FlowFavicon;
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    const savedLang = localStorage.getItem('lang');
    if (savedLang) {
      setLang(savedLang);
    }

    return () => {
      document.title = originalTitle;
      if (link && originalHref) {
        link.href = originalHref;
      }
    };
  }, []);

  useEffect(() => {
    fetch('https://api.github.com/repos/RafaelParoni/Flow/releases/latest')
      .then(res => res.json())
      .then(data => {
        if (data && data.tag_name) {
          setRelease(data);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleLangChange = (e) => {
    const newLang = e.target.value;
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  const t = translations[lang] || translations['pt'];

  const exeAsset = release?.assets?.find(asset => asset.name.endsWith('.exe'));
  const downloadLink = exeAsset ? exeAsset.browser_download_url : `${FLOW_REPO_URL}/releases/latest`;
  const githubUrl = import.meta.env.VITE_FLOW_GITHUB || FLOW_REPO_URL;

  const slideIcons = [
    <FaDownload key="dl" />,
    <FaDesktop key="host" />,
    <FaNetworkWired key="client" />,
    <FaCheckCircle key="done" />
  ];
  const currentSlide = t.guideSlides[guideStep] || t.guideSlides[0];

  const handleDownloadWithGuide = () => {
    setGuideStep(0);
    setShowGuideModal(true);
  };

  return (
    <div className="paroni-sync-container">
      {/* NAVBAR */}
      <>
        <div className="mobile-brand">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>
            Flow
          </h2>
        </div>

        <nav className="navbar">
          <div className="nav-brand">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>
              Flow
            </h2>
            <a className="navbar-subtitle" href="/" target="_blank" rel="noopener noreferrer">By: Rafael Paroni</a>
            <a href={`https://www.instagram.com/${import.meta.env.VITE_INSTAGRAM}`} target="_blank" rel="noopener noreferrer" className="deck-icon-btn" aria-label="Instagram">
              <FaInstagram size={24} />
            </a>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="deck-icon-btn" aria-label="Github">
              <FaGithub size={24} />
            </a>
          </div>

          <div className="nav-links">
            <a href="#download" className="nav-link">{t.navDownload}</a>
            <a href="#recursos" className="nav-link">{t.navFeatures}</a>
          </div>

          <div className="nav-controls">
            <select
              className="lang-select"
              value={lang}
              onChange={handleLangChange}
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
              <option value="es">ES</option>
            </select>

            <button onClick={toggleTheme} className="icon-button" aria-label="Toggle Theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </nav>
      </>

      {/* HERO SECTION */}
      <section className="sync-hero animate-fade-in" style={{ paddingTop: '12rem', paddingBottom: '6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <img
            src={FlowLogo}
            alt="Flow Logo"
            style={{ width: '90px', height: 'auto', filter: 'drop-shadow(0 4px 15px rgba(6, 182, 212, 0.5))' }}
          />
          <h1 className="sync-title" style={{ background: 'linear-gradient(135deg, #06B6D4, #3B82F6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', margin: 0 }}>
            {t.heroTitle}
          </h1>
        </div>
        <p className="sync-subtitle">{t.heroSub}</p>

        <p style={{ maxWidth: '800px', margin: '0 auto 2rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1.1rem' }}>
          {t.heroDesc}
        </p>

        <div className="sync-btn-group" style={{ justifyContent: 'center' }}>
          {isMobile ? (
            <span className="sync-btn sync-btn-primary" style={{ background: 'var(--bg-color)', color: 'var(--text-muted)', border: '1px solid var(--border-color)', cursor: 'not-allowed', opacity: 0.7 }}>
              <FaDownload />
              {t.downloadBtn}
            </span>
          ) : (
            <a href="#download" className="sync-btn sync-btn-primary" style={{ background: 'linear-gradient(135deg, #06B6D4, #3B82F6)', border: 'none' }}>
              <FaDownload />
              {t.downloadBtn}
            </a>
          )}
          <a href="#recursos" className="sync-btn sync-btn-outline">
            <FaTools />
            {t.featuresBtn}
          </a>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="recursos" className="sync-features">
        <h2 className="sync-features-title">{t.featuresTitle}</h2>
        <div className="features-grid">
          {t.features.map((feature, idx) => (
            <div
              key={idx}
              className="feature-card"
              style={{ '--feature-color': featureColors[idx] }}
            >
              <div className="feature-icon" style={{ color: featureColors[idx] }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="sync-note" style={{ borderLeftColor: '#06B6D4' }}>
          {t.note}
        </div>
      </section>

      {/* DOWNLOAD SECTION */}
      <section id="download" className="sync-download-section">
        <div className="sync-download-card">
          <h2>{t.downloadTitle}</h2>
          <p>{t.downloadDesc}</p>

          {isMobile && (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'left', lineHeight: '1.5' }}>
              {t.mobileWarning}
            </div>
          )}

          {isMobile ? (
            <span className="sync-btn sync-btn-primary" style={{ display: 'inline-flex', padding: '1rem 2.5rem', fontSize: '1.1rem', background: 'var(--bg-color)', color: 'var(--text-muted)', border: '1px solid var(--border-color)', cursor: 'not-allowed', opacity: 0.7 }}>
              <FaDownload size={20} />
              {t.latestVersion}
            </span>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <a
                href={downloadLink}
                onClick={handleDownloadWithGuide}
                className="sync-btn sync-btn-primary"
                style={{ display: 'inline-flex', padding: '1rem 2.5rem', fontSize: '1.1rem', background: 'linear-gradient(135deg, #06B6D4, #3B82F6)', border: 'none' }}
              >
                <FaDownload size={20} />
                {t.latestVersion}
              </a>
              <a href={downloadLink} className="sync-download-alt-link">
                {t.downloadWithoutGuide}
              </a>
            </div>
          )}

          <span className="sync-version-info" style={{ display: 'block', marginTop: '1rem' }}>
            {t.versionPrefix} {release?.tag_name || 'v1.5.12'} • Windows 10/11 • {release?.assets?.[0]?.size ? (release.assets[0].size / 1024 / 1024).toFixed(1) + ` ${t.mbText}` : `~19 ${t.mbText}`}
          </span>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="sync-faq-section">
        <h2 className="sync-faq-title">{t.faqTitle}</h2>
        <div className="sync-faq-list">
          {t.faqItems.map((item, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div
                key={idx}
                className={`sync-faq-card ${isExpanded ? 'expanded' : ''}`}
              >
                <div
                  className="sync-faq-header"
                  onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                >
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{item.title}</h3>
                  <button className="sync-faq-toggle-btn">
                    {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                </div>
                {isExpanded && (
                  <div className="sync-faq-content">
                    <p>{item.desc}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* GUIDE MODAL */}
      {showGuideModal && (
        <div className="flow-guide-overlay" onClick={() => setShowGuideModal(false)}>
          <div className="flow-guide-modal" onClick={(e) => e.stopPropagation()}>
            <div className="flow-guide-header">
              <span className="flow-guide-badge">
                <FaPlayCircle />
                {t.guideBadge}
              </span>
              <button
                type="button"
                className="flow-guide-close-icon"
                onClick={() => setShowGuideModal(false)}
                aria-label={t.guideExit}
              >
                <FaTimes />
              </button>
            </div>

            <div className="flow-guide-body">
              <span className="flow-guide-step-pill">
                {t.guideStepLabel} {guideStep + 1} {t.guideOfLabel} {t.guideSlides.length}
              </span>
              <div className="flow-guide-slide-icon">
                {slideIcons[guideStep]}
              </div>
              <h3>{currentSlide.title}</h3>
              <p>{currentSlide.desc}</p>
              {currentSlide.tip && (
                <div className="flow-guide-tip">{currentSlide.tip}</div>
              )}
            </div>

            <div className="flow-guide-footer">
              <div className="flow-guide-dots">
                {t.guideSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`flow-guide-dot ${guideStep === idx ? 'active' : ''}`}
                    onClick={() => setGuideStep(idx)}
                    aria-label={`${t.guideStepLabel} ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flow-guide-actions">
                <button
                  type="button"
                  className="flow-guide-btn"
                  onClick={() => setGuideStep((prev) => Math.max(0, prev - 1))}
                  disabled={guideStep === 0}
                >
                  <FaChevronLeft />
                  {t.guidePrev}
                </button>

                {guideStep < t.guideSlides.length - 1 && (
                  <button
                    type="button"
                    className="flow-guide-btn flow-guide-btn-primary"
                    onClick={() => setGuideStep((prev) => Math.min(t.guideSlides.length - 1, prev + 1))}
                  >
                    {t.guideNext}
                    <FaChevronRight />
                  </button>
                )}

                <button
                  type="button"
                  className="flow-guide-btn flow-guide-btn-exit"
                  onClick={() => setShowGuideModal(false)}
                >
                  <FaTimes />
                  {t.guideExit}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
