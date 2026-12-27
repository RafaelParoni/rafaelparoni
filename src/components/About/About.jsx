import { profile } from '../../data/profile';
import {
  ArrowUpRightIcon,
  DownloadIcon,
  LinkedInIcon,
} from '../Icons/Icons';
import './About.css';

export function About() {
  return (
    <section id="sobre" className="about">
      <div className="container">
        <header className="about__header">
          <p className="about__eyebrow">
            <span className="about__eyebrow-mark" aria-hidden="true" />
            <span>04 / SOBRE MIM</span>
          </p>
        </header>

        <div className="about__grid">
          {/* Coluna esquerda: bio, dados rápidos e botão de currículo */}
          <div className="about__bio-col">
            <h2 className="about__title">
              Código limpo, visão prática e foco em entrega real.
            </h2>

            <div className="about__paragraphs">
              {profile.bioParagraphs.map((paragraph) => (
                <p key={paragraph} className="about__text">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="about__facts">
              <div className="about__fact">
                <dt className="about__fact-label">Formação</dt>
                <dd className="about__fact-value">{profile.education}</dd>
              </div>

              <div className="about__fact">
                <dt className="about__fact-label">Localização</dt>
                <dd className="about__fact-value">{profile.locationFull}</dd>
              </div>

              <div className="about__fact">
                <dt className="about__fact-label">Disponibilidade</dt>
                <dd className="about__fact-value">{profile.availability}</dd>
              </div>
            </dl>

            <div className="about__actions">
              <a
                href={profile.resumeUrl}
                download="Curriculo-Rafael-Paroni.pdf"
                className="btn btn--primary"
              >
                <DownloadIcon size={16} />
                <span>Baixar Currículo (PDF)</span>
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <LinkedInIcon size={16} />
                <span>Ver LinkedIn</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>
          </div>

          {/* Coluna direita: stack técnica organizada por categoria */}
          <div className="about__stack-card">
            <span className="about__stack-bar" aria-hidden="true" />

            <div className="about__stack-header">
              <span className="about__stack-label">STACK TÉCNICA</span>
              <span className="about__stack-count">4 áreas</span>
            </div>

            <div className="about__stack-groups">
              {profile.stackGroups.map((group) => (
                <div key={group.title} className="about__stack-group">
                  <h3 className="about__stack-group-title">{group.title}</h3>
                  <ul className="about__stack-list">
                    {group.items.map((item) => (
                      <li key={item} className="about__stack-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
