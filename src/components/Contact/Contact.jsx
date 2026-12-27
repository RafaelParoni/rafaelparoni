import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DiscordIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SendIcon,
  WhatsAppIcon,
} from '../Icons/Icons';
import './Contact.css';

const PROJECT_TYPES = ['Site', 'Bot', 'Software', 'Vaga'];
const MAX_TEXTAREA_HEIGHT = 360;

export function Contact() {
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState('Site');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [discordCopied, setDiscordCopied] = useState(false);
  const messageRef = useRef(null);

  useEffect(() => {
    const el = messageRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT);
    el.style.height = `${nextHeight}px`;
    el.style.overflowY =
      el.scrollHeight > MAX_TEXTAREA_HEIGHT ? 'auto' : 'hidden';
  }, [message]);

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.discordHandle);
      setDiscordCopied(true);
      window.setTimeout(() => setDiscordCopied(false), 2000);
    } catch {
      setDiscordCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    const text = `Oi Rafa! Meu nome é ${trimmedName}, vim pelo seu site.\nTipo: ${projectType}\nMensagem: ${trimmedMessage}`;
    const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setName('');
    setMessage('');
  };

  return (
    <section id="contato" className="contact">
      <div className="container">
        <header className="contact__header">
          <p className="contact__eyebrow">
            <span className="contact__eyebrow-mark" aria-hidden="true" />
            <span>05 / CONTATO</span>
          </p>
        </header>

        <div className="contact__grid">
          {/* Coluna esquerda: canais diretos */}
          <div className="contact__channels-col">
            <h2 className="contact__title">
              Vamos tirar sua ideia do papel ou conversar sobre uma vaga.
            </h2>

            <p className="contact__subtitle">
              Escolha o canal que preferir — respondo rápido no WhatsApp,
              Discord ou e-mail.
            </p>

            <a
              href={profile.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__whatsapp-cta"
            >
              <span className="contact__whatsapp-main">
                <WhatsAppIcon size={18} />
                <span>Chamar no WhatsApp agora</span>
              </span>
              <ArrowUpRightIcon size={16} />
            </a>

            <div className="contact__links-grid">
              <button
                type="button"
                onClick={handleCopyDiscord}
                className={`contact__channel-card ${
                  discordCopied ? 'contact__channel-card--copied' : ''
                }`}
                title="Clique para copiar o usuário do Discord"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <DiscordIcon size={17} />
                </span>
                <span className="contact__channel-info">
                  <span className="contact__channel-name">Discord</span>
                  <span className="contact__channel-meta">
                    {discordCopied
                      ? 'Copiado!'
                      : `@${profile.links.discordHandle}`}
                  </span>
                </span>
                {discordCopied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              </button>

              <a
                href={profile.links.email}
                className="contact__channel-card"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <MailIcon size={17} />
                </span>
                <span className="contact__channel-info">
                  <span className="contact__channel-name">E-mail</span>
                  <span className="contact__channel-meta">
                    {profile.links.emailAddress}
                  </span>
                </span>
                <ArrowUpRightIcon size={14} />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <LinkedInIcon size={17} />
                </span>
                <span className="contact__channel-info">
                  <span className="contact__channel-name">LinkedIn</span>
                  <span className="contact__channel-meta">Rafael Paroni</span>
                </span>
                <ArrowUpRightIcon size={14} />
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <GitHubIcon size={17} />
                </span>
                <span className="contact__channel-info">
                  <span className="contact__channel-name">GitHub</span>
                  <span className="contact__channel-meta">@RafaelParoni</span>
                </span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>

            {/* QR Code do WhatsApp (visível no desktop/PC) */}
            <div className="contact__qr-card">
              <div className="contact__qr-info">
                <span className="contact__qr-eyebrow">
                  <WhatsAppIcon size={13} />
                  <span>ESCANEIE PELO CELULAR</span>
                </span>
                <p className="contact__qr-title">Abrir conversa no WhatsApp</p>
                <p className="contact__qr-text">
                  Está no computador? Aponte a câmera do celular para o QR Code
                  abaixo e fale comigo direto no WhatsApp.
                </p>
              </div>

              <div className="contact__qr-frame">
                <img
                  src="/images/WHATSAPP-QR-CUSTOM.svg"
                  alt="QR Code para iniciar conversa no WhatsApp com Rafael Paroni"
                  className="contact__qr-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Coluna direita: formulário simples */}
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-header">
              <span className="contact__form-label">ENVIE UMA MENSAGEM</span>
              <span className="contact__form-note">Abre direto no WhatsApp</span>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label">
                Nome
              </label>
              <input
                id="contact-name"
                type="text"
                className="contact__input"
                placeholder="Seu nome ou empresa"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                required
              />
            </div>

            <div className="contact__field">
              <span className="contact__label">Tipo de projeto</span>
              <div
                className="contact__type-group"
                role="radiogroup"
                aria-label="Tipo de projeto"
              >
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={projectType === type}
                    className={`contact__type-btn ${
                      projectType === type ? 'contact__type-btn--active' : ''
                    }`}
                    onClick={() => setProjectType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                Mensagem
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                className="contact__textarea"
                rows={4}
                placeholder="Conte rapidamente o que você precisa, prazo ou detalhes da vaga..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary contact__submit">
              <SendIcon size={15} />
              <span>Enviar mensagem</span>
            </button>

            {submitted && (
              <p className="contact__feedback" role="status">
                WhatsApp aberto com sua mensagem preenchida. Obrigado pelo
                contato!
              </p>
            )}
          </form>
        </div>

        {/* Rodapé minimalista */}
        <footer className="site-footer">
          <span className="site-footer__copy">
            &copy; {new Date().getFullYear()} {profile.name} &middot;{' '}
            {profile.locationFull}
          </span>
          <a href="#inicio" className="site-footer__top">
            Voltar ao topo &uarr;
          </a>
        </footer>
      </div>
    </section>
  );
}
