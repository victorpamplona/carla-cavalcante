import { writeFileSync } from 'node:fs';
import { clinic, courses, messages, treatments } from './conteudo.mjs';

const title = 'Clínica Carla Cavalcante | Estética e cursos em Castanhal';
const description = 'Estética facial e corporal personalizada em Castanhal, PA. Conheça os procedimentos, o Método Sublime e os cursos para profissionais da estética.';
const whatsapp = (message) => 'https://wa.me/' + clinic.phone + '?text=' + encodeURIComponent(message);
const external = 'target="_blank" rel="noopener noreferrer"';
const photo = (name, width, height, alt, options = 'loading="lazy" decoding="async"') =>
  '<img src="./assets/' + name + '.webp" width="' + width + '" height="' + height + '" alt="' + alt + '" ' + options + '>';
const contact = (message, label, style = 'text-link', attrs = '') =>
  '<a class="' + style + '" href="' + whatsapp(message) + '" ' + external + ' ' + attrs + '>' + label + '</a>';
const nav = '<a href="#inicio">Início</a><a href="#sobre">Sobre</a><a href="#procedimentos">Procedimentos</a><a href="#metodo">Método Sublime</a><a href="#cursos">Cursos</a><a href="#clinica">A clínica</a>';
const symbol = photo('marca', 220, 228, '');
const logo = photo('logo', 500, 149, 'Carla Cavalcante', 'decoding="async"');
const meeting = contact(messages.appointment, 'Agendar consulta', 'button button--small');
const treatmentLink = (name) => contact('Olá! Gostaria de conversar com a Clínica Carla Cavalcante sobre ' + name + '.', 'Consultar pelo WhatsApp', 'text-link', 'aria-label="Consultar sobre ' + name + ' pelo WhatsApp"');
const text = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const attr = (value) => text(value).replaceAll('"', '&quot;');
const { reviews, visit } = clinic;
const whatsappIcon = '<svg width="26" height="26" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 10.132c-.23-.115-1.36-.67-1.57-.745-.21-.077-.363-.115-.516.115-.153.229-.593.745-.727.898-.133.153-.267.172-.497.057-.23-.115-.969-.357-1.845-1.138-.682-.608-1.143-1.36-1.277-1.589-.134-.23-.014-.354.1-.469.104-.103.23-.267.345-.4.115-.134.153-.23.23-.383.076-.153.038-.286-.02-.4-.057-.115-.515-1.246-.707-1.705-.187-.447-.376-.386-.516-.393-.134-.007-.287-.008-.44-.008s-.401.058-.612.287c-.21.229-.803.784-.803 1.913s.822 2.22.937 2.373c.115.153 1.618 2.471 3.921 3.465.548.237.976.378 1.31.484.55.175 1.05.15 1.446.091.441-.066 1.36-.555 1.552-1.092.191-.535.191-.995.134-1.091-.058-.096-.21-.154-.44-.269Z" transform="translate(-.65 .15) scale(.9)"/><path d="M13.62 2.37A7.9 7.9 0 0 0 8 0 7.98 7.98 0 0 0 1.1 12L0 16l4.1-1.07A7.96 7.96 0 0 0 8 15.94a7.97 7.97 0 0 0 5.62-13.57ZM8 14.6a6.6 6.6 0 0 1-3.37-.92l-.24-.14-2.43.64.65-2.36-.16-.26A6.63 6.63 0 1 1 8 14.6Z"/></svg>';
const mapPin = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 10c0 4.5-7 10-7 10s-7-5.5-7-10a7 7 0 1 1 14 0Z" stroke="currentColor" stroke-width="1.65"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" stroke-width="1.65"/></svg>';

const treatmentGroups = treatments.map(({ id, name, entries }) => `
  <section id="painel-${id}" class="treatment-group" data-treatment-group aria-labelledby="titulo-${id}">
    <h3 id="titulo-${id}" class="category-title">${name}</h3>
      <div class="treatment-list">${entries.map(([label, copy]) => `
        <details name="procedimentos-${id}">
          <summary><span>${label}</span><span class="disclosure" aria-hidden="true"></span></summary>
          <div class="treatment-detail"><p>${copy}</p>${treatmentLink(label)}</div>
        </details>`).join('')}
      </div>
  </section>`).join('');

const courseCards = courses.map((course) => `<article class="course" id="${course.id}" data-reveal>
  <div class="course-visual" aria-hidden="true"><span class="course-number">${course.number}</span><span class="course-mark">${course.mark}</span><span class="course-visual-caption">Formação profissional</span></div>
  <div class="course-copy">
    <p class="course-audience">${course.audience}</p>
    <h3>${course.name}</h3>
    <p>${course.description}</p>
    ${contact('Olá! Gostaria de saber mais sobre o curso ' + course.name + ' e sobre as próximas turmas.', course.action)}
  </div>
</article>`).join('');

const formOptions = treatments.map(({ name, entries }) => `<optgroup label="${attr(name)}">${entries.map(([label]) => `<option>${text(label)}</option>`).join('')}</optgroup>`).join('');

const structured = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  name: clinic.name,
  url: clinic.site,
  image: clinic.site + 'assets/carla.webp',
  telephone: '+' + clinic.phone,
  description,
  address: {
    '@type': 'PostalAddress', streetAddress: 'Alameda São José - Estrela', addressLocality: 'Castanhal', addressRegion: 'PA', postalCode: '68743-130', addressCountry: 'BR',
  },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' }],
  sameAs: [clinic.instagram],
};

const page = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#f8f7f2">
  <script>document.documentElement.classList.add('js');</script>
  <script>window.setTimeout(() => document.documentElement.classList.add('pronto'), 1500);</script>
  <link rel="canonical" href="${clinic.site}">
  <link rel="icon" href="./assets/marca.webp" type="image/webp">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${clinic.site}">
  <meta property="og:image" content="${clinic.site}assets/carla.webp">
  <meta property="og:image:alt" content="Retrato de Carla Cavalcante">
  <link rel="preload" href="./assets/zodiak-300.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3.27/dist/lenis.css">
  <link rel="stylesheet" href="./estilo.css">
  <script type="application/ld+json">${JSON.stringify(structured)}</script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/SplitText.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.3.27/dist/lenis.min.js" defer></script>
  <script src="./interacoes.js" defer></script>
</head>
<body>
  <div class="loader" data-loader hidden aria-hidden="true">
    <div class="loader-inner">
      ${logo}
      <div class="loader-meter"><span data-loader-bar></span></div>
      <span class="loader-percent" data-loader-value>0%</span>
    </div>
  </div>
  <script>
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const intro = document.querySelector('[data-loader]');
      intro.hidden = false;
      document.documentElement.classList.add('is-loading');
    }
  </script>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="header" data-header>
    <div class="shell header-inner">
      <a href="#inicio" class="brand" aria-label="Clínica Carla Cavalcante, início">${logo}</a>
      <button class="menu-toggle button button--outline" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-haspopup="dialog" hidden>
        <span>Menu</span><i aria-hidden="true"></i>
      </button>
      <nav id="menu" class="nav" aria-label="Navegação principal">${nav}</nav>
      <div class="header-appointment">${meeting}</div>
    </div>
  </header>
  <dialog class="mobile-menu" id="menu-mobile" aria-label="Menu principal" data-lenis-prevent>
    <div class="shell mobile-menu-inner">
      <div class="mobile-menu-top">
        <a href="#inicio" class="brand" aria-label="Clínica Carla Cavalcante, início">${logo}</a>
        <button class="menu-close button button--dark-outline" type="button" autofocus>Fechar <i aria-hidden="true"></i></button>
      </div>
      <nav aria-label="Navegação móvel">${nav}</nav>
      <div class="mobile-menu-cta">${contact(messages.appointment, 'Agendar consulta', 'button button--light')}</div>
    </div>
  </dialog>
  <main id="conteudo">
    <section id="inicio" class="hero" aria-labelledby="hero-title">
      <div class="hero-picture">${photo('carla', 800, 958, 'Retrato de Carla Cavalcante', 'fetchpriority="high" decoding="async" data-hero-photo')}</div>
      <div class="shell hero-inner">
        <div class="hero-text">
          <p class="eyebrow hero-location">Estética e formação · Castanhal, PA</p>
          <h1 id="hero-title">Cuidado que respeita sua <em>individualidade.</em></h1>
          <p class="hero-signature">Carla Cavalcante · Estética e formação</p>
          <p class="hero-description">Conheça os tratamentos da clínica e as formações desenvolvidas para profissionais da estética.</p>
          <div class="actions">
            <a class="button button--light" href="#procedimentos">Ver procedimentos</a>
            <a class="button button--dark-outline" href="#cursos">Conhecer os cursos</a>
          </div>
        </div>
      </div>
    </section>

    <section id="sobre" class="section about" aria-labelledby="about-title">
      <div class="shell editorial">
        <figure class="about-figure" data-reveal>${photo('carla-clinica', 850, 949, 'Carla Cavalcante em sua sala de atendimento em Castanhal')}</figure>
        <div class="about-copy" data-reveal>
          <p class="eyebrow">Sobre Carla Cavalcante</p>
          <h2 id="about-title">Técnica no atendimento. <em>Escuta no cuidado.</em></h2>
          <p>Sou Carla Cavalcante, esteticista, mentora e criadora do Método Sublime. Há sete anos atuo na estética, com foco no cuidado facial e em protocolos que respeitam as características de cada pele.</p>
          <p>Compartilho essa abordagem com profissionais que querem levar mais critério e atenção aos detalhes para seus atendimentos.</p>
          <a class="text-link" href="#metodo">Entenda o Método Sublime</a>
        </div>
      </div>
    </section>

    <section class="section experience" aria-labelledby="experience-title">
      <div class="shell experience-inner">
        <div data-reveal>
          <p class="eyebrow">A experiência na clínica</p>
          <h2 id="experience-title">O cuidado começa <em>pela escuta.</em></h2>
        </div>
        <dl class="experience-list" data-reveal>
          <div><dt>Avaliação estética</dt><dd>Uma conversa sobre sua pele, sua rotina e o que você deseja cuidar.</dd></div>
          <div><dt>Protocolos personalizados</dt><dd>Escolhas orientadas pela avaliação e pelas necessidades de cada pessoa.</dd></div>
          <div><dt>Atendimento acolhedor</dt><dd>Tempo para tirar dúvidas e entender as opções de cuidado.</dd></div>
        </dl>
      </div>
    </section>

    <section id="procedimentos" class="section procedures" aria-labelledby="procedures-title">
      <div class="shell">
        <div class="section-intro" data-reveal>
          <div><p class="eyebrow">Atendimento estético</p><h2 id="procedures-title">Possibilidades de <em>cuidado.</em></h2></div>
          <p>Explore por categoria. Se tiver dúvidas sobre como começar, a consulta estética é o primeiro passo.</p>
        </div>
        <div class="treatment-browser">
        <div class="treatment-tabs" data-tabs hidden aria-label="Categorias de procedimentos">
          ${treatments.map(({ id, name }) => `<button type="button" id="aba-${id}" data-target="painel-${id}" aria-controls="painel-${id}">${name}</button>`).join('')}
        </div>
        ${treatmentGroups}
        </div>
        <div class="consultation-callout" data-reveal><div><p class="eyebrow">Não sabe por onde começar?</p><h3>Uma conversa pode ajudar a encontrar o cuidado mais adequado.</h3></div>${contact(messages.appointment, "Conversar sobre uma avaliação", "button button--small")}</div>
      </div>
    </section>

    <section id="metodo" class="section method" aria-labelledby="method-title">
      <div class="shell method-inner">
        <div class="method-emblem" aria-hidden="true" data-reveal>${symbol}</div>
        <div class="method-copy" data-reveal>
          <p class="eyebrow">Metodologia autoral</p>
          <h2 id="method-title">Método <em>Sublime.</em></h2>
          <p class="method-credit">Criado por Carla Cavalcante</p>
          <p>O Método Sublime nasceu da experiência da Carla no atendimento. Ela o desenvolveu para adaptar protocolos às características de cada pele e ensina essa abordagem na sua formação profissional.</p>
          <a class="button button--light" href="#curso-metodo-sublime">Ver a formação no Método Sublime</a>
        </div>
      </div>
    </section>

    <section class="section home-care" aria-labelledby="home-title">
      <div class="shell home-inner">
        <div class="home-brand-panel" data-reveal><p class="home-brand" aria-hidden="true">Bioage</p><span>Cuidados para sua rotina</span><small>Produtos disponíveis na clínica</small></div>
        <div data-reveal>
          <p class="eyebrow">Cuidados em casa</p>
          <h2 id="home-title">O cuidado continua <em>além da clínica.</em></h2>
          <p>A clínica oferece produtos Bioage para complementar sua rotina de cuidado em casa. Converse com a equipe para conhecer as opções disponíveis e receber orientação.</p>
          ${contact(messages.products, 'Conversar sobre produtos Bioage')}
        </div>
      </div>
    </section>

    <section id="cursos" class="section training" aria-labelledby="training-title">
      <div class="shell">
        <div class="section-intro" data-reveal>
          <div><p class="eyebrow">Formação profissional</p><h2 id="training-title">Da prática <em>ao ensino.</em></h2></div>
          <p>Formações para profissionais da estética que querem aprimorar suas técnicas e ampliar os serviços que oferecem.</p>
        </div>
        <div class="course-grid">${courseCards}</div>
      </div>
    </section>

    <section class="section visit" id="clinica" aria-labelledby="visit-title">
      <div class="shell visit-inner">
        <div data-reveal>
          <p class="eyebrow">A clínica em Castanhal, PA</p>
          <h2 id="visit-title">Um espaço para <em>cuidar de você.</em></h2>
          ${text(visit.address) ? `<address>${text(visit.address)}</address>` : ''}
          <dl class="visit-hours">${visit.hours.map(([day, time]) => `<div><dt>${text(day)}</dt><dd>${text(time)}</dd></div>`).join('')}</dl>
          ${contact(messages.directions, 'Confirmar informações pelo WhatsApp')}
          <a class="text-link visit-route" href="${clinic.google}" ${external}>Abrir localização no Google Maps</a>
        </div>
        <div class="map-panel" data-reveal>
          <iframe title="Localização da Clínica Carla Cavalcante no Google Maps" src="${attr(visit.mapEmbed)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          <a class="map-link" href="${clinic.google}" ${external}>
            <span class="map-pin">${mapPin}</span>
            <span><strong>Como chegar</strong><small>${text(visit.address)}</small></span>
          </a>
        </div>
      </div>
    </section>

    <section class="section reputation" aria-labelledby="reputation-title">
      <div class="shell reputation-inner">
        <div>
          <p class="eyebrow">Avaliações no Google</p>
          <h2 id="reputation-title">Experiências de quem <em>já passou por aqui.</em></h2>
          <a class="text-link" href="${clinic.google}" ${external}>Ler as avaliações no Google</a>
        </div>
        ${reviews ? `<div class="review-score" data-review-card aria-label="Avaliação no Google: nota ${attr(reviews.rating)} de 5, com ${attr(reviews.total)} avaliações">
          <div class="review-score-layout">
            <div class="review-score-summary" aria-hidden="true">
              <p class="review-rating" data-review-count data-value="${attr(reviews.rating)}">${text(reviews.rating)}</p>
              <div class="review-stars" aria-hidden="true">${Array.from({ length: 5 }, (_, index) => `<span class="review-star" style="--i:${index}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="review-star-empty" d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path class="review-star-fill" d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z"/></svg></span>`).join('')}</div>
              <p class="review-total">${text(reviews.total)} avaliações</p>
            </div>
            <div class="review-distribution" aria-hidden="true">
              ${reviews.distribution.map((percentage, index) => `<div class="review-distribution-row"><span>${5 - index}★</span><div class="review-bar"><i style="--v:${Number(percentage) / 100};--i:${index}"></i></div><span class="review-percent">${text(percentage)}%</span></div>`).join('')}
            </div>
          </div>
          <div class="review-score-footer"><span>Avaliações públicas no Google</span><a class="button button--small" href="${clinic.google}" ${external}>Ver no Google</a></div>
        </div>` : ''}
      </div>
      ${reviews?.quotes?.length ? `<div class="shell review-quotes">${reviews.quotes.map(({ name, quote }) => `<figure><blockquote>${text(quote)}</blockquote><figcaption>${text(name)}</figcaption></figure>`).join('')}</div>` : ''}
    </section>

    <section class="section contact" id="contato" aria-labelledby="contact-title">
      <div class="shell">
        <div class="contact-grid">
          <div class="contact-copy">
            <p class="eyebrow">Fale com a clínica</p>
            <h2 id="contact-title">Seu próximo passo <em>começa aqui.</em></h2>
            <div class="contact-actions">
              ${contact(messages.appointment, 'Agendar pelo WhatsApp', 'button button--light')}
              ${contact(messages.training, 'Falar sobre os cursos', 'button button--dark-outline')}
            </div>
          </div>
          <form class="contact-form" data-contact-form data-whatsapp="https://wa.me/${clinic.phone}" hidden>
            <h3>Comece a conversa</h3>
            <label for="contact-name">Seu nome</label>
            <input id="contact-name" name="nome" autocomplete="given-name" maxlength="80" required>
            <label for="contact-service">Assunto de interesse</label>
            <select id="contact-service" name="procedimento" required>
              <option value="">Selecione uma opção</option>
              ${formOptions}
              <option>Curso Método Sublime</option>
              <option>Curso Banho de Lua Profissional</option>
              <option>Produtos Bioage</option>
              <option>Quero ajuda para escolher</option>
            </select>
            <label for="contact-message">Mensagem <span>(opcional)</span></label>
            <textarea id="contact-message" name="mensagem" rows="3" maxlength="400" aria-describedby="contact-note"></textarea>
            <p id="contact-note">A mensagem abre no WhatsApp para você revisar e enviar. Evite incluir dados de saúde.</p>
            <button class="button" type="submit">Continuar no WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer">
    <div class="shell footer-main">
      <a class="brand" href="#inicio" aria-label="Clínica Carla Cavalcante, início">${logo}</a>
      <nav aria-label="Navegação do rodapé">${nav}</nav>
      <div class="footer-contact">
        <a href="${clinic.instagram}" ${external}>Instagram</a>
        ${contact(messages.appointment, 'WhatsApp', 'footer-whatsapp')}
        <a href="#clinica">${clinic.city}</a>
      </div>
    </div>
    <p class="shell copyright">© ${new Date().getFullYear()} Clínica Carla Cavalcante. Todos os direitos reservados.</p>
  </footer>
  <div class="scroll-story" data-scroll-story aria-hidden="true"><span class="scroll-story__dot"></span></div>
  ${contact(messages.appointment, whatsappIcon, 'floating-contact', 'aria-label="Agendar consulta pelo WhatsApp"')}
</body>
</html>
`;

writeFileSync(new URL('./dist/index.html', import.meta.url), page);

