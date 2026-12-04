// Rolagem suave para desktop e âncoras; mantém o toque nativo e respeita movimento reduzido.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!prefersReducedMotion.matches && typeof window.Lenis === 'function') {
  try {
    const lenis = new window.Lenis({
      autoRaf: true,
      anchors: { offset: -76 },
      lerp: 0.1
    });
    window.siteLenis = lenis;
  } catch (error) {
    // Em caso de falha, a rolagem nativa permanece disponível.
  }
}

// Entrada do título principal: SplitText mascara as linhas e o GSAP anima uma única vez.
const hero = document.querySelector('.hero');
const heroTitle = hero?.querySelector('h1');
const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (hero && heroTitle) {
  const revealHero = () => document.documentElement.classList.add('pronto');
  window.setTimeout(revealHero, 1500);

  if (motionPreference.matches && window.gsap && window.SplitText) {
    try {
      gsap.registerPlugin(SplitText);
      const heroMedia = gsap.matchMedia();
      heroMedia.add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create(heroTitle, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit(self) {
            const supporting = [
              '.hero-location',
              '.hero-signature',
              '.hero-description',
              '.hero .actions'
            ].map((selector) => hero.querySelector(selector)).filter(Boolean);

            const animated = [...self.lines, ...supporting];
            const timeline = gsap.timeline({
              onStart: () => animated.forEach((element) => { element.style.willChange = 'transform, opacity'; }),
              onComplete: () => animated.forEach((element) => { element.style.willChange = ''; })
            });
            timeline.from(self.lines, {
              yPercent: 110,
              duration: 1.05,
              ease: 'expo.out',
              stagger: 0.12
            });
            if (supporting.length) {
              timeline.from(supporting, {
                y: 18,
                autoAlpha: 0,
                duration: 0.72,
                ease: 'power3.out',
                stagger: 0.08
              }, '-=0.8');
            }
            revealHero();
            return timeline;
          }
        });
      });
    } catch (error) {
      revealHero();
    }
  } else {
    revealHero();
  }
}


const reviewCard = document.querySelector('[data-review-card]');
if (reviewCard) {
  const reviewValue = reviewCard.querySelector('[data-review-count]');
  const targetRating = Number(String(reviewValue.dataset.value).replace(',', '.'));
  const reviewMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (reviewMotion && 'IntersectionObserver' in window) {
    reviewValue.textContent = '0,0';
    document.documentElement.classList.add('reviews-motion-ready');
    const reviewObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target;
        card.classList.add('foi');
        const startedAt = performance.now();
        const duration = 1400;
        const easeOutCubic = (progress) => 1 - Math.pow(1 - progress, 3);
        const animateRating = (now) => {
          const progress = Math.min(1, (now - startedAt) / duration);
          const value = targetRating * easeOutCubic(progress);
          reviewValue.textContent = value.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
          if (progress < 1) requestAnimationFrame(animateRating);
        };
        requestAnimationFrame(animateRating);
        reviewObserver.unobserve(card);
      }
    }, { threshold: 0.4 });
    reviewObserver.observe(reviewCard);
  } else {
    reviewCard.classList.add('foi');
    reviewValue.textContent = targetRating.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
}

const loader = document.querySelector('[data-loader]');

if (!loader.hidden) {
  const progress = loader.querySelector('[data-loader-value]');
  const bar = loader.querySelector('[data-loader-bar]');
  const portrait = document.querySelector('[data-hero-photo]');
  let ready = portrait.complete;
  if (!ready) {
    portrait.addEventListener('load', () => { ready = true; }, { once: true });
    portrait.addEventListener('error', () => { ready = true; }, { once: true });
  }

  const started = performance.now();
  function tick(now) {
    if (loader.hidden) return;
    const elapsed = now - started;
    const done = elapsed >= 1550 || (elapsed >= 850 && ready);
    const percent = done ? 100 : Math.min(96, Math.floor(elapsed / 850 * 96));
    progress.textContent = percent + '%';
    bar.style.transform = 'scaleX(' + percent / 100 + ')';
    if (!done) {
      requestAnimationFrame(tick);
      return;
    }

    setTimeout(() => {
      loader.classList.add('is-complete');
      document.documentElement.classList.remove('is-loading');
      setTimeout(() => { loader.hidden = true; }, 250);
    }, 120);
  }
  requestAnimationFrame(tick);
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#menu-mobile');
const desktopMenu = document.querySelector('#menu');
const mobile = matchMedia('(max-width: 800px)');

if (typeof mobileMenu.showModal === 'function') {
  desktopMenu.classList.add('is-enhanced');
  menuButton.hidden = false;
  menuButton.addEventListener('click', () => {
    mobileMenu.showModal();
    menuButton.setAttribute('aria-expanded', 'true');
  });
  mobileMenu.querySelector('.menu-close').addEventListener('click', () => mobileMenu.close());
  mobileMenu.addEventListener('close', () => menuButton.setAttribute('aria-expanded', 'false'));
  mobileMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    mobileMenu.close();
    const href = link.getAttribute('href');
    if (!href.startsWith('#')) return;
    const section = document.getElementById(href.slice(1));
    section.setAttribute('tabindex', '-1');
    requestAnimationFrame(() => section.focus({ preventScroll: true }));
  });
  mobile.addEventListener('change', () => {
    if (!mobile.matches && mobileMenu.open) mobileMenu.close();
  });
}

const header = document.querySelector('[data-header]');
const mobileMenuIsOpen = () => Boolean(mobileMenu?.open);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastHeaderY = window.scrollY;
let headerFrame = 0;

function revealHeader() {
  header.classList.remove('escondido');
}

header.addEventListener('focusin', revealHeader);
header.addEventListener('transitionrun', (event) => {
  if (event.propertyName === 'transform') header.classList.add('is-moving');
});
header.addEventListener('transitionend', (event) => {
  if (event.propertyName === 'transform') header.classList.remove('is-moving');
});
mobileMenu?.addEventListener('close', revealHeader);
mobileMenu?.addEventListener('open', revealHeader);

function updateHeaderOnFrame() {
  headerFrame = 0;
  const currentY = Math.max(0, window.scrollY);
  header.classList.toggle('solido', currentY > 20);

  if (reducedMotion || mobileMenuIsOpen() || header.contains(document.activeElement)) {
    revealHeader();
    if (Math.abs(currentY - lastHeaderY) > 6) lastHeaderY = currentY;
    return;
  }

  const difference = currentY - lastHeaderY;
  if (Math.abs(difference) <= 6) return;

  if (currentY <= 120 || difference < -6) {
    revealHeader();
  } else if (difference > 6) {
    header.classList.add('escondido');
  }
  lastHeaderY = currentY;
}

function scheduleHeaderUpdate() {
  if (headerFrame) return;
  headerFrame = requestAnimationFrame(updateHeaderOnFrame);
}

updateHeaderOnFrame();
window.addEventListener('scroll', scheduleHeaderUpdate, { passive: true });

const tabList = document.querySelector('[data-tabs]');
const tabs = Array.from(tabList.querySelectorAll('button'));
const panels = tabs.map((tab) => document.getElementById(tab.dataset.target));

function selectCategory(activeTab, focus = false) {
  tabs.forEach((tab, index) => {
    const active = tab === activeTab;
    tab.tabIndex = active ? 0 : -1;
    tab.setAttribute('aria-selected', String(active));
    panels[index].hidden = !active;
  });
  if (focus) activeTab.focus();
}

tabList.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  const panel = panels[index];
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', () => selectCategory(tab));
  tab.addEventListener('keydown', (event) => {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectCategory(tabs[next], true);
  });
});
selectCategory(tabs[0]);
tabList.hidden = false;

const contactForm = document.querySelector('[data-contact-form]');
const nameField = contactForm.elements.namedItem('nome');
nameField.addEventListener('input', () => nameField.setCustomValidity(''));
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(contactForm);
  const name = data.get('nome').trim();
  if (!name) {
    nameField.setCustomValidity('Digite seu nome para continuar.');
    nameField.reportValidity();
    return;
  }

  const procedure = data.get('procedimento');
  const note = data.get('mensagem').trim();
  const lines = [
    'Olá, Clínica Carla Cavalcante!',
    'Meu nome é ' + name + '.',
    'Assunto de interesse: ' + procedure + '.',
  ];
  if (note) lines.push('Mensagem: ' + note);
  const whatsapp = new URL(contactForm.dataset.whatsapp);
  whatsapp.searchParams.set('text', lines.join('\n'));
  window.location.assign(whatsapp.href);
});
contactForm.hidden = false;

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section));
}


// Indicador narrativo de progresso: acompanha a rolagem real sem interferir na navegação.
const scrollStory = document.querySelector('[data-scroll-story]');
if (scrollStory && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let scrollFrame = 0;
  const dot = scrollStory.querySelector('.scroll-story__dot');
  const updateStory = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
      const travel = Math.max(0, scrollStory.clientHeight - dot.offsetHeight);
      dot.style.transform = 'translate3d(0,' + (travel * progress).toFixed(2) + 'px,0)';

      const marker = window.innerHeight * 0.48;
      const sections = Array.from(document.querySelectorAll('main section'));
      const active = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom > marker;
      });
      const darkSection = active && (active.classList.contains('hero') || active.classList.contains('method') || active.classList.contains('contact'));
      scrollStory.dataset.tone = darkSection ? 'dark' : 'light';
      scrollStory.classList.toggle('is-near-end', progress > 0.94);
    });
  };
  updateStory();
  window.addEventListener('scroll', updateStory, { passive: true });
  window.addEventListener('resize', updateStory, { passive: true });
  window.addEventListener('load', updateStory, { once: true });
  if ('ResizeObserver' in window) {
    const storyResizeObserver = new ResizeObserver(updateStory);
    storyResizeObserver.observe(document.documentElement);
  }
}
