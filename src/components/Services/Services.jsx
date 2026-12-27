import { services, processSteps } from '../../data/services';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  AutomationIcon,
  BotIcon,
  GlobeIcon,
} from '../Icons/Icons';
import './Services.css';

const SERVICE_ICONS = {
  globe: GlobeIcon,
  bot: BotIcon,
  automation: AutomationIcon,
};

export function Services() {
  return (
    <section id="servicos" className="services">
      <div className="container">
        {/* Cabeçalho da seção */}
        <header className="services__header">
          <p className="services__eyebrow">
            <span className="services__eyebrow-mark" aria-hidden="true" />
            <span>02 / SERVIÇOS</span>
          </p>

          <div className="services__heading-row">
            <h2 className="services__title">
              Soluções pensadas para o problema que você precisa resolver.
            </h2>
            <p className="services__subtitle">
              Sem jargão técnico: foco em clareza, velocidade e entregas que
              realmente funcionam para o seu negócio ou comunidade.
            </p>
          </div>
        </header>

        {/* Grid com os 3 cards de serviço */}
        <div className="services__grid">
          {services.map((service) => {
            const IconComponent = SERVICE_ICONS[service.icon];

            return (
              <article key={service.id} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </span>
                  <span className="service-card__index">{service.number}</span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">
                  {service.description}
                </p>

                <ul className="service-card__list">
                  {service.deliverables.map((item) => (
                    <li key={item} className="service-card__list-item">
                      <span
                        className="service-card__bullet"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-card__footer">
                  <a
                    href={service.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-card__cta"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mini passo a passo de como funciona */}
        <div className="services__process" aria-labelledby="process-heading">
          <span className="services__process-bar" aria-hidden="true" />

          <div className="services__process-header">
            <span className="services__process-label">COMO EU TRABALHO</span>
            <h3 id="process-heading" className="services__process-title">
              Do primeiro contato ao projeto no ar, sem complicação.
            </h3>
          </div>

          <ol className="services__process-steps">
            {processSteps.map((step, index) => (
              <li key={step.number} className="process-step">
                <div className="process-step__head">
                  <span className="process-step__number">{step.number}</span>
                  {index < processSteps.length - 1 && (
                    <span className="process-step__arrow" aria-hidden="true">
                      <ArrowRightIcon size={15} />
                    </span>
                  )}
                </div>
                <h4 className="process-step__title">{step.title}</h4>
                <p className="process-step__description">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
