import { useEffect, useState } from 'react';
import { projects as fallbackProjects, projectCategories } from '../../data/projects';
import { profile } from '../../data/profile';
import { ArrowUpRightIcon, GitHubIcon } from '../Icons/Icons';
import './Projects.css';

const GITHUB_STARRED_URL =
  'https://api.github.com/users/RafaelParoni/starred?per_page=100';

const IGNORED_REPOS = new Set(['rafaelparoni']);

const fallbackByRepoUrl = new Map(
  fallbackProjects.map((project) => [project.repoUrl.toLowerCase(), project])
);

const TOPIC_LABELS = {
  'react-js': 'React',
  'node-js': 'Node.js',
  nodejs: 'Node.js',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  python: 'Python',
  html: 'HTML',
  css: 'CSS',
  mysql: 'MySQL',
  firebase: 'Firebase',
  axios: 'Axios',
  'socket-io': 'Socket.io',
};

function formatTopic(topic) {
  const key = topic.toLowerCase();
  if (TOPIC_LABELS[key]) return TOPIC_LABELS[key];
  return topic.charAt(0).toUpperCase() + topic.slice(1);
}

function inferCategory(repo) {
  const lang = (repo.language || '').toLowerCase();
  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();

  if (
    lang === 'python' ||
    text.includes('windows') ||
    text.includes('desktop') ||
    text.includes('stream deck') ||
    text.includes('kvm')
  ) {
    return { category: 'desktop', categoryLabel: 'Software Desktop' };
  }

  return { category: 'web', categoryLabel: 'Aplicação Web' };
}

function mapGitHubRepos(repos) {
  const filtered = repos.filter(
    (repo) =>
      repo?.owner?.login?.toLowerCase() === 'rafaelparoni' &&
      !IGNORED_REPOS.has(repo.name.toLowerCase())
  );

  if (filtered.length === 0) return fallbackProjects;

  return filtered.map((repo, index) => {
    const preset = fallbackByRepoUrl.get(repo.html_url.toLowerCase());
    const inferred = inferCategory(repo);

    const apiTags = Array.isArray(repo.topics)
      ? repo.topics.slice(0, 4).map(formatTopic)
      : [];

    const tags =
      apiTags.length > 0
        ? apiTags
        : preset?.tags || (repo.language ? [repo.language] : []);

    const liveUrl =
      repo.homepage && repo.homepage.trim().length > 0
        ? repo.homepage.trim()
        : preset?.liveUrl || null;

    return {
      id: preset?.id || repo.name.toLowerCase(),
      number: String(index + 1).padStart(2, '0'),
      name: preset?.name || repo.name.replace(/[-_]/g, ' '),
      category: preset?.category || inferred.category,
      categoryLabel: preset?.categoryLabel || inferred.categoryLabel,
      summary:
        repo.description && repo.description.trim().length > 0
          ? repo.description.trim()
          : preset?.summary || 'Projeto desenvolvido e mantido no GitHub.',
      tags,
      liveUrl,
      repoUrl: repo.html_url,
    };
  });
}

function ProjectCardSkeleton() {
  return (
    <article className="project-card project-card--skeleton" aria-hidden="true">
      <div className="project-card__top">
        <span className="skeleton skeleton--pill" />
        <span className="skeleton skeleton--index" />
      </div>

      <span className="skeleton skeleton--title" />

      <div className="skeleton-lines">
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line skeleton--line-short" />
      </div>

      <div className="project-card__tags">
        <span className="skeleton skeleton--tag" />
        <span className="skeleton skeleton--tag" />
        <span className="skeleton skeleton--tag skeleton--tag-wide" />
        <span className="skeleton skeleton--tag" />
      </div>

      <div className="project-card__actions">
        <span className="skeleton skeleton--btn" />
        <span className="skeleton skeleton--btn skeleton--btn-sm" />
      </div>
    </article>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [items, setItems] = useState(fallbackProjects);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFromGitHub() {
      try {
        const response = await fetch(GITHUB_STARRED_URL, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`GitHub API ${response.status}`);
        }

        const data = await response.json();
        if (Array.isArray(data)) {
          setItems(mapGitHubRepos(data));
        }
      } catch (error) {
        if (error.name === 'AbortError') return;
        setItems(fallbackProjects);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadFromGitHub();

    return () => controller.abort();
  }, []);

  const filteredProjects =
    activeCategory === 'todos'
      ? items
      : items.filter((project) => project.category === activeCategory);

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
                  disabled={isLoading}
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

        {/* Grid de projetos ou esqueleto de carregamento */}
        <div
          className="projects__grid"
          aria-busy={isLoading}
          aria-live="polite"
        >
          {isLoading ? (
            <>
              <span className="sr-only">Carregando projetos do GitHub...</span>
              {Array.from({ length: 6 }).map((_, index) => (
                <ProjectCardSkeleton key={index} />
              ))}
            </>
          ) : (
            filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-card__top">
                  <span className="project-card__category">
                    {project.categoryLabel}
                  </span>
                  <span className="project-card__index">{project.number}</span>
                </div>

                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <ul className="project-card__tags" aria-label="Tecnologias">
                  {project.tags.map((tag) => (
                    <li key={tag} className="project-card__tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__btn project-card__btn--primary"
                    >
                      <span>Ver ao vivo</span>
                      <ArrowUpRightIcon size={15} />
                    </a>
                  )}

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__btn project-card__btn--outline"
                  >
                    <GitHubIcon size={15} />
                    <span>GitHub</span>
                  </a>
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
