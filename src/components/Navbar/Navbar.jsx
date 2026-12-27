import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { profile } from '../../data/profile';
import {
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  WhatsAppIcon,
} from '../Icons/Icons';
import './Navbar.css';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeNav, setActiveNav] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setActiveNav(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        {/* Esquerda: Marca */}
        <a
          href="#inicio"
          className="navbar__brand"
          onClick={() => handleNavClick('inicio')}
        >
          {profile.brand}
        </a>

        {/* Meio: Navegação */}
        <nav className="navbar__nav" aria-label="Navegação principal">
          <ul className="navbar__list">
            {profile.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`navbar__link ${
                    activeNav === item.id ? 'navbar__link--active' : ''
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Direita: Tema, WhatsApp, GitHub */}
        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'
            }
            title={theme === 'light' ? 'Tema escuro' : 'Tema claro'}
          >
            {theme === 'light' ? <MoonIcon size={17} /> : <SunIcon size={17} />}
          </button>

          <span className="navbar__divider" aria-hidden="true" />

          <a
            href={profile.resumeUrl}
            download="Curriculo-Rafael-Paroni.pdf"
            className="navbar__cv-btn"
            title="Baixar Currículo (PDF)"
          >
            <DownloadIcon size={14} />
            <span>CV</span>
          </a>

          <a
            href={profile.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__icon-btn"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <WhatsAppIcon size={17} />
          </a>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <GitHubIcon size={17} />
          </a>

          <button
            type="button"
            className="navbar__icon-btn navbar__menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav className="navbar__mobile" aria-label="Navegação mobile">
          <ul className="container navbar__mobile-list">
            {profile.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`navbar__mobile-link ${
                    activeNav === item.id ? 'navbar__mobile-link--active' : ''
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                download="Curriculo-Rafael-Paroni.pdf"
                className="navbar__mobile-link navbar__mobile-link--cv"
                onClick={() => setMenuOpen(false)}
              >
                Baixar Currículo (PDF)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
