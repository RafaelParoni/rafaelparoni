import projectsData from './projects.json';

const MAX_REPO_LINKS = 5;

export const projectCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'desktop', label: 'Desktop & Automação' },
  { id: 'discord-bot', label: 'Discord Bot' },
];

function extractRepoName(url) {
  try {
    const pathname = new URL(url).pathname.replace(/\/+$/, '');
    const parts = pathname.split('/').filter(Boolean);
    return parts[1] || parts[0] || '';
  } catch {
    return '';
  }
}

function normalizeRepoLinks(project) {
  const rawList = Array.isArray(project.repoUrls)
    ? project.repoUrls
    : project.repoUrl
      ? [project.repoUrl]
      : [];

  const validItems = rawList
    .map((entry) => {
      if (typeof entry === 'string') {
        const url = entry.trim();
        return url ? { url, label: '' } : null;
      }

      if (entry && typeof entry === 'object' && typeof entry.url === 'string') {
        const url = entry.url.trim();
        const label = typeof entry.label === 'string' ? entry.label.trim() : '';
        return url ? { url, label } : null;
      }

      return null;
    })
    .filter(Boolean)
    .slice(0, MAX_REPO_LINKS);

  return validItems.map((item, idx) => ({
    url: item.url,
    label:
      item.label ||
      (validItems.length === 1
        ? 'GitHub'
        : extractRepoName(item.url) || `GitHub ${idx + 1}`),
  }));
}

function normalizeLiveLink(project) {
  const defaultLabel = 'Site oficial';

  if (
    project.liveUrl &&
    typeof project.liveUrl === 'object' &&
    typeof project.liveUrl.url === 'string'
  ) {
    const url = project.liveUrl.url.trim();
    const label =
      typeof project.liveUrl.label === 'string'
        ? project.liveUrl.label.trim()
        : '';
    return {
      liveUrl: url || null,
      liveLabel: label || defaultLabel,
    };
  }

  const url =
    typeof project.liveUrl === 'string' ? project.liveUrl.trim() : '';
  const label =
    typeof project.liveLabel === 'string' ? project.liveLabel.trim() : '';

  return {
    liveUrl: url || null,
    liveLabel: label || defaultLabel,
  };
}

const sortedProjects = [...projectsData].sort(
  (a, b) => Number(Boolean(b.starred)) - Number(Boolean(a.starred))
);

export const projects = sortedProjects.map((project, index) => ({
  ...project,
  ...normalizeLiveLink(project),
  starred: Boolean(project.starred),
  number: project.number || String(index + 1).padStart(2, '0'),
  tags: Array.isArray(project.tags) ? project.tags : [],
  linksLabel:
    typeof project.linksLabel === 'string' ? project.linksLabel.trim() : '',
  repoLinks: normalizeRepoLinks(project),
}));
