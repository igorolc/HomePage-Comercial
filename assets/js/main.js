(() => {
  'use strict';

  const VCARD_FILENAME = 'Igor-Oliveira-Costa.vcf';
  const TOAST_DURATION_MS = 3000;

  /**
   * Inicializa o menu mobile acessível (.nav-toggle / #site-nav).
   */
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav') || document.querySelector('.site-nav');

    if (!toggle || !nav) {
      return;
    }

    const header = toggle.closest('header') || document.querySelector('header');

    const isOpen = () => nav.classList.contains('is-open');

    const setMenuState = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    const closeMenu = ({ restoreFocus = false } = {}) => {
      if (!isOpen()) {
        return;
      }
      setMenuState(false);
      if (restoreFocus) {
        toggle.focus();
      }
    };

    // Garante estado inicial consistente com o DOM
    if (!toggle.hasAttribute('aria-expanded')) {
      toggle.setAttribute('aria-expanded', isOpen() ? 'true' : 'false');
    }

    toggle.addEventListener('click', () => {
      setMenuState(!isOpen());
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('.nav-link, .nav-cta')) {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (!isOpen()) {
        return;
      }
      const clickedInsideHeader = header
        ? header.contains(event.target)
        : nav.contains(event.target) || toggle.contains(event.target);

      if (!clickedInsideHeader) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        const focusWasInsideNav = nav.contains(document.activeElement);
        closeMenu({ restoreFocus: focusWasInsideNav });
      }
    });
  }

  /**
   * Cria ou reutiliza a estrutura do modal #lightbox no DOM.
   * @returns {HTMLElement}
   */
  function ensureLightboxElement() {
    const existing = document.getElementById('lightbox');
    if (existing) {
      return existing;
    }

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" hidden>
        <div class="lightbox-backdrop" data-lightbox-close></div>
        <div class="lightbox-dialog">
          <div class="lightbox-header">
            <h2 id="lightbox-title" class="lightbox-title"></h2>
            <button type="button" class="lightbox-close" data-lightbox-close aria-label="Fechar visualização">Fechar</button>
          </div>
          <div class="lightbox-body"></div>
          <p class="lightbox-caption"></p>
        </div>
      </div>
    `.trim();

    const lightbox = wrapper.firstElementChild;
    document.body.appendChild(lightbox);
    return lightbox;
  }

  /**
   * Inicializa o lightbox para elementos [data-lightbox-trigger].
   */
  function initLightbox() {
    const triggers = document.querySelectorAll('[data-lightbox-trigger]');
    if (!triggers.length) {
      return;
    }

    const lightbox = ensureLightboxElement();
    const titleEl = lightbox.querySelector('#lightbox-title');
    const bodyEl = lightbox.querySelector('.lightbox-body');
    const captionEl = lightbox.querySelector('.lightbox-caption');
    const closeButton = lightbox.querySelector('.lightbox-close');

    if (!titleEl || !bodyEl || !captionEl || !closeButton) {
      return;
    }

    let lastTrigger = null;
    let previousBodyOverflow = '';

    const isLightboxOpen = () => !lightbox.hidden && lightbox.classList.contains('is-open');

    const openLightbox = (trigger) => {
      const media = trigger.querySelector('svg, img');
      bodyEl.replaceChildren();

      if (media) {
        const clone = media.cloneNode(true);
        clone.removeAttribute('id');
        bodyEl.appendChild(clone);
      }

      titleEl.textContent = trigger.getAttribute('data-lightbox-title') || '';
      captionEl.textContent = trigger.getAttribute('data-lightbox-caption') || '';

      lastTrigger = trigger;
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      lightbox.hidden = false;
      lightbox.removeAttribute('hidden');
      lightbox.classList.add('is-open');

      closeButton.focus();
    };

    const closeLightbox = () => {
      if (!isLightboxOpen()) {
        return;
      }

      lightbox.classList.remove('is-open');
      lightbox.hidden = true;
      document.body.style.overflow = previousBodyOverflow;
      bodyEl.replaceChildren();

      if (lastTrigger && typeof lastTrigger.focus === 'function' && lastTrigger.isConnected) {
        lastTrigger.focus();
      }
      lastTrigger = null;
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openLightbox(trigger);
      });
    });

    lightbox.addEventListener('click', (event) => {
      if (event.target.closest('[data-lightbox-close]')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!isLightboxOpen()) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = Array.from(
          lightbox.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /**
   * Obtém ou cria o elemento .toast acessível para feedback ao usuário.
   * @returns {HTMLElement}
   */
  function ensureToastElement() {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }

    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    return toast;
  }

  /**
   * Monta o conteúdo vCard 3.0 usando CRLF (\r\n).
   * @returns {string}
   */
  function buildVCardContent() {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Igor Oliveira Costa',
      'N:Costa;Igor;Oliveira;;',
      'TITLE:Engenheiro Eletricista',
      'TEL;TYPE=CELL,VOICE:+5519997759344',
      'ADR;TYPE=WORK:;;Araraquara;SP;;Brasil',
      'NOTE:Projetos de Automação Industrial e Comercial, Cabines Primárias, Postos de Transformação Simplificados e Projetos Elétricos em Geral.',
      'END:VCARD',
    ];

    return `${lines.join('\r\n')}\r\n`;
  }

  /**
   * Inicializa o download de vCard (.vcf) para botões [data-vcard-download].
   */
  function initVCardDownload() {
    const buttons = document.querySelectorAll('[data-vcard-download]');
    if (!buttons.length) {
      return;
    }

    let toastTimerId = null;

    const showToast = (message) => {
      const toast = ensureToastElement();
      toast.textContent = message;
      toast.classList.add('is-visible');

      if (toastTimerId !== null) {
        window.clearTimeout(toastTimerId);
      }

      toastTimerId = window.setTimeout(() => {
        toast.classList.remove('is-visible');
        toastTimerId = null;
      }, TOAST_DURATION_MS);
    };

    const triggerDownload = () => {
      const vcardContent = buildVCardContent();
      const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = VCARD_FILENAME;
      link.style.display = 'none';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

      showToast(`Contato salvo (${VCARD_FILENAME})`);
    };

    buttons.forEach((button) => {
      button.addEventListener('click', triggerDownload);
    });
  }

  function init() {
    initMobileNav();
    initLightbox();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
