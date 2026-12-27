const WHATSAPP_BASE = 'https://wa.me/5512982087099?text=';

const buildWhatsAppLink = (message) =>
  `${WHATSAPP_BASE}${encodeURIComponent(message)}`;

export const services = [
  {
    id: 'sites',
    number: '01',
    icon: 'globe',
    title: 'Criação de Sites',
    description:
      'Landing pages, sites institucionais e sistemas web responsivos e rápidos, pensados para gerar confiança e converter visitantes em clientes.',
    deliverables: [
      'Landing pages e sites institucionais',
      'Sistemas web sob medida e painéis',
      'Layout responsivo e carregamento rápido',
    ],
    ctaLabel: 'Orçar um site',
    ctaHref: buildWhatsAppLink(
      'Olá Rafael! Tenho interesse em Criação de Sites e gostaria de conversar sobre um projeto.'
    ),
  },
  {
    id: 'discord-bots',
    number: '02',
    icon: 'bot',
    title: 'Bots de Discord',
    description:
      'Bots estáveis e personalizados para automatizar e engajar sua comunidade, com recursos sob medida e integração completa.',
    deliverables: [
      'Moderação automática e gestão de servidor',
      'Sistemas de economia, níveis e RPG',
      'Integração com APIs, webhooks e painéis web',
    ],
    ctaLabel: 'Orçar um bot',
    ctaHref: buildWhatsAppLink(
      'Olá Rafael! Tenho interesse em um Bot de Discord personalizado e gostaria de conversar.'
    ),
  },
  {
    id: 'softwares-automacoes',
    number: '03',
    icon: 'automation',
    title: 'Softwares e Automações',
    description:
      'Ferramentas sob medida para eliminar trabalho manual, economizar tempo no dia a dia e deixar sua rotina mais produtiva.',
    deliverables: [
      'Aplicativos desktop leves e fáceis de usar',
      'Utilitários personalizados para sua rotina',
      'Automação de tarefas repetitivas e fluxos',
    ],
    ctaLabel: 'Orçar automação',
    ctaHref: buildWhatsAppLink(
      'Olá Rafael! Tenho interesse em Softwares ou Automações e gostaria de conversar.'
    ),
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Conversa / Briefing',
    description:
      'Entendemos o seu problema, objetivo e referências para definir escopo, prazo e valor com total transparência.',
  },
  {
    number: '02',
    title: 'Desenvolvimento',
    description:
      'Construo o projeto com entregas parciais para você acompanhar o andamento e aprovar cada detalhe sem surpresas.',
  },
  {
    number: '03',
    title: 'Entrega e Suporte',
    description:
      'Coloco tudo para rodar, explico como usar e acompanho você no pós-entrega para garantir que tudo funcione perfeitamente.',
  },
];
