import { useEffect, useState } from 'react';
import { profile } from '../../data/profile';
import { ArrowUpRightIcon, BrazilFlagIcon, WhatsAppIcon } from '../../components/Icons/Icons';
import { Services } from '../../components/Services/Services';
import { Projects } from '../../components/Projects/Projects';
import { About } from '../../components/About/About';
import { Contact } from '../../components/Contact/Contact';
import './Home.css';

export function Home() {
  const [imgMissing, setImgMissing] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [specialtyIndex, setSpecialtyIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSpecialtyIndex((prev) => (prev + 1) % profile.roleSpecialties.length);
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main>
      <section id="inicio" className="hero">
        <div className="container hero__grid">
          {/* Coluna esquerda: apresentação e sobre */}
          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-mark" aria-hidden="true" />
              <span className="hero__eyebrow-text">
                {profile.rolePrefix}{' '}
                <span className="hero__role-rotator" aria-live="polite">
                  {profile.roleSpecialties.map((specialty, index) => (
                    <span
                      key={specialty}
                      className={`hero__role-word ${index === specialtyIndex
                        ? 'hero__role-word--active'
                        : ''
                        }`}
                      aria-hidden={index !== specialtyIndex}
                    >
                      {specialty}
                    </span>
                  ))}
                </span>
                <span className="hero__eyebrow-sep" aria-hidden="true">
                  &middot;
                </span>
                <span className="hero__location">
                  <BrazilFlagIcon width={16} height={11} />
                  <span>- {profile.location}</span>
                </span>
              </span>
            </p>

            <h1 className="hero__title">{profile.name}</h1>

            <p className="hero__tagline">{profile.tagline}</p>

            <p className="hero__about">{profile.about}</p>

            <div className="hero__actions">
              <a href="#projetos" className="btn btn--primary">
                <span>Ver projetos</span>
                <ArrowUpRightIcon size={16} />
              </a>

              <a
                href={profile.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <WhatsAppIcon size={16} />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            <div className="hero__meta">
              <div className="hero__meta-block">
                <span className="hero__meta-label">Stack principal</span>
                <ul className="hero__stack-list">
                  {profile.stack.map((tech) => (
                    <li key={tech} className="hero__stack-item">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hero__meta-block">
                <span className="hero__meta-label">Formação</span>
                <p className="hero__meta-value">{profile.education}</p>
              </div>
            </div>
          </div>

          {/* Coluna direita: composição em camadas com foto recortada */}
          <div className="hero__visual">
            <div className="hero__stage">
              <div className="hero__frame" aria-hidden="true">
                <span className="hero__corner hero__corner--tl">+</span>
                <span className="hero__corner hero__corner--tr">+</span>
                <span className="hero__corner hero__corner--bl">+</span>
                <span className="hero__corner hero__corner--br">+</span>

                <span className="hero__accent-bar" />
                <span className="hero__watermark">PARONI</span>
              </div>

              {!imgMissing ? (
                <>
                  {!imgLoaded && (
                    <div
                      className="skeleton hero__portrait-skeleton"
                      aria-hidden="true"
                    />
                  )}
                  <img
                    src="/images/rafael-paroni.jpeg"
                    alt="Retrato de Rafael Paroni"
                    className={`hero__portrait ${
                      imgLoaded ? 'hero__portrait--loaded' : ''
                    }`}
                    loading="eager"
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgMissing(true)}
                  />
                </>
              ) : (
                <div className="hero__portrait-placeholder">
                  <span>Coloque sua foto PNG sem fundo em</span>
                  <code>public/images/rafael-paroni.jpeg</code>
                </div>
              )}
            </div>

            <div className="hero__caption">
              <span>01 / RAFAEL PARONI</span>
              <span>SJC &middot; BR</span>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
