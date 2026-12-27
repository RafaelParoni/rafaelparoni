import projectsData from './projects.json';

export const projectCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'desktop', label: 'Desktop & Automação' },
];

const sortedProjects = [...projectsData].sort(
  (a, b) => Number(Boolean(b.starred)) - Number(Boolean(a.starred))
);

export const projects = sortedProjects.map((project, index) => ({
  ...project,
  starred: Boolean(project.starred),
  number: project.number || String(index + 1).padStart(2, '0'),
  tags: Array.isArray(project.tags) ? project.tags : [],
}));
