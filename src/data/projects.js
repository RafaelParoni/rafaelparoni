export const projectCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'desktop', label: 'Desktop & Automação' },
];

export const projects = [
  {
    id: 'flow',
    number: '01',
    name: 'Flow',
    category: 'desktop',
    categoryLabel: 'Software Desktop',
    summary:
      'KVM Multi-PC na rede local para controlar vários computadores com um único mouse e teclado, compartilhando atalhos, áudio e área de transferência.',
    tags: ['Python', 'pywebview', 'Windows API', 'Rede Local'],
    liveUrl: 'https://flow.rafaelparoni.dev/',
    repoUrl: 'https://github.com/RafaelParoni/Flow',
  },
  {
    id: 'paroni-downloader',
    number: '02',
    name: 'Paroni Downloader',
    category: 'desktop',
    categoryLabel: 'Software Desktop',
    summary:
      'Aplicativo leve para Windows que baixa vídeos e áudios do YouTube, TikTok, Instagram e músicas do Spotify em um só lugar, sem anúncios.',
    tags: ['Python', 'HTML', 'CSS', 'Windows'],
    liveUrl: 'https://paroni-downloader.vercel.app/',
    repoUrl: 'https://github.com/RafaelParoni/Paroni-Downloader',
  },
  {
    id: 'fastclip',
    number: '03',
    name: 'FastClip',
    category: 'web',
    categoryLabel: 'Aplicação Web',
    summary:
      'Ferramenta web para recortar vídeos longos direto no navegador com timeline interativa — processamento 100% local, sem enviar arquivos para servidores.',
    tags: ['React', 'JavaScript', 'FFmpeg.wasm', 'JSZip'],
    liveUrl: 'https://fast-clip-paroni.vercel.app',
    repoUrl: 'https://github.com/RafaelParoni/FastClipParoni',
  },
  {
    id: 'paronideck',
    number: '04',
    name: 'ParoniDeck',
    category: 'desktop',
    categoryLabel: 'Web + Automação',
    summary:
      'Stream Deck web moderno para acionar sons do Soundpad e ajustar o volume individual de apps (Spotify, Chrome) direto do celular ou tablet.',
    tags: ['Node.js', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: null,
    repoUrl: 'https://github.com/RafaelParoni/ParoniDeck',
  },
  {
    id: 'letrassauro',
    number: '05',
    name: 'Letrassauro',
    category: 'web',
    categoryLabel: 'Web Game + API',
    summary:
      'Jogo web diário de adivinhação inspirado em Wordle/Termo com temática paleontológica, apoiado por API serverless com sorteio determinístico diário.',
    tags: ['TypeScript', 'Node.js', 'Serverless', 'REST API'],
    liveUrl: 'https://letrassauro.vercel.app/',
    repoUrl: 'https://github.com/RafaelParoni/LetrassauroAPI',
  },
  {
    id: 'qrcustom',
    number: '06',
    name: 'QR Custom',
    category: 'web',
    categoryLabel: 'Aplicação Web',
    summary:
      'Gerador de QR Codes personalizados para links, Pix, Wi-Fi, WhatsApp e contatos, com prévia instantânea, tema claro/escuro e múltiplos idiomas.',
    tags: ['React', 'JavaScript', 'Node.js', 'CSS'],
    liveUrl: 'https://qr-custom.vercel.app',
    repoUrl: 'https://github.com/RafaelParoni/QrCustom',
  },
];
