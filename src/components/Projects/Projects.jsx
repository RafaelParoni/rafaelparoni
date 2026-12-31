import { useState } from 'react';
import { projects, projectCategories } from '../../data/projects';
import { profile } from '../../data/profile';
import { ArrowUpRightIcon, GitHubIcon, StarIcon } from '../Icons/Icons';
import './Projects.css';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('todos');

  const filteredProjects =
    activeCategory === 'todos'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projetos" className="projects">
      <div className="container">
        {/* Cabeçalho da seção */}
        <header className="projects__header">
          <p className="projects__eyebrow">
            <span className="projects__eyebrow-mark" aria-hidden="true" />
            <span>03 / PROJETOS</span>
          </p>

          <div className="projects__heading-row">
            <div>
              <h2 className="projects__title">
                Projetos reais em produção e código aberto.
              </h2>
              <p className="projects__subtitle">
                Uma seleção dos meus melhores trabalhos entre aplicações web,
                softwares desktop e ferramentas de automação.
              </p>
            </div>

            <div
              className="projects__filters"
              role="tablist"
              aria-label="Filtrar projetos por categoria"
            >
              {projectCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  className={`projects__filter-btn ${
                    activeCategory === category.id
                      ? 'projects__filter-btn--active'
                      : ''
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Grid de projetos */}
        <div className="projects__grid">
          {filteredProjects.length === 0 ? (
            <div className="projects__empty">
              <p className="projects__empty-text">
                Nenhum projeto encontrado nesta categoria.
              </p>
            </div>
          ) : (
            filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`project-card ${
                  project.starred ? 'project-card--starred' : ''
                }`}
              >
                <div className="project-card__top">
                  <span className="project-card__category">
                    {project.categoryLabel}
                  </span>
                  <div className="project-card__meta">
                    {project.starred && (
                      <span
                        className="project-card__star"
                        title="Projeto em destaque"
                        aria-label="Projeto em destaque"
                      >
                        <StarIcon size={14} />
                      </span>
                    )}
                    <span className="project-card__index">{project.number}</span>
                  </div>
                </div>

                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__summary">{project.summary}</p>

                {project.tags.length > 0 && (
                  <ul className="project-card__tags" aria-label="Tecnologias">
                    {project.tags.map((tag) => (
                      <li key={tag} className="project-card__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-card__footer">
                  {project.linksLabel ? (
                    <>
                      {project.liveUrl && (
                        <div className="project-card__actions">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card__btn project-card__btn--primary"
                          >
                            <span>{project.liveLabel}</span>
                            <ArrowUpRightIcon size={15} />
                          </a>
                        </div>
                      )}

                      {project.repoLinks.length > 0 && (
                        <div className="project-card__repos">
                          <span className="project-card__links-label">
                            {project.linksLabel}
                          </span>
                          <div className="project-card__actions">
                            {project.repoLinks.map((repo) => (
                              <a
                                key={repo.url}
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-card__btn project-card__btn--outline"
                              >
                                <GitHubIcon size={15} />
                                <span>{repo.label}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="project-card__actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__btn project-card__btn--primary"
                        >
                          <span>{project.liveLabel}</span>
                          <ArrowUpRightIcon size={15} />
                        </a>
                      )}

                      {project.repoLinks.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__btn project-card__btn--outline"
                        >
                          <GitHubIcon size={15} />
                          <span>{repo.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        {/* Rodapé da seção com link para o GitHub */}
        <div className="projects__footer">
          <p className="projects__footer-text">
            Quer explorar mais experimentos e repositórios?
          </p>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="projects__footer-link"
          >
            <GitHubIcon size={16} />
            <span>Ver perfil completo no GitHub</span>
            <ArrowUpRightIcon size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
