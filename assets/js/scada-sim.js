(() => {
  'use strict';

  const POLL_INTERVAL_MS = 1000;
  const CHART_POINTS_COUNT = 24;
  const CHART_WIDTH = 480;
  const CHART_HEIGHT = 120;
  const GEN_NOMINAL_KW = 276;
  const MAX_LOG_ITEMS = 5;

  /**
   * Formata horário local em HH:MM:SS.
   * @param {Date} [date]
   * @returns {string}
   */
  function formatTime(date = new Date()) {
    const pad = (value) => String(value).padStart(2, '0');
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }

  /**
   * Formata segundos totais em MM:SS.
   * @param {number} totalSeconds
   * @returns {string}
   */
  function formatCycle(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  /**
   * Formata número no padrão brasileiro (vírgula decimal).
   * @param {number} value
   * @param {number} decimals
   * @returns {string}
   */
  function formatPtBr(value, decimals = 0) {
    return value.toLocaleString('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  /**
   * Gera número pseudoaleatório em torno de um valor base dentro de limites.
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  /**
   * Restringe um valor numérico ao intervalo [min, max].
   * @param {number} value
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /**
   * Atualiza o texto de todos os elementos [data-sim="<key>"] dentro de um container.
   * @param {ParentNode} root
   * @param {string} key
   * @param {string} text
   */
  function setSimText(root, key, text) {
    const nodes = root.querySelectorAll(`[data-sim="${key}"]`);
    nodes.forEach((node) => {
      node.textContent = text;
    });
  }

  /**
   * Atualiza uma propriedade de estilo de todos os elementos [data-sim="<key>"] dentro de um container.
   * @param {ParentNode} root
   * @param {string} key
   * @param {string} prop
   * @param {string} value
   */
  function setSimStyle(root, key, prop, value) {
    const nodes = root.querySelectorAll(`[data-sim="${key}"]`);
    nodes.forEach((node) => {
      node.style[prop] = value;
    });
  }

  /**
   * Obtém o elemento atualmente em fullscreen nativo (com fallback prefixado).
   * @returns {Element|null}
   */
  function getNativeFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  /**
   * Inicializa o controle de Tela Cheia (nativo + fallback CSS) para todos os [data-scada-shell].
   */
  function initFullscreen() {
    const shells = document.querySelectorAll('[data-scada-shell]');
    if (!shells.length) {
      return;
    }

    let previousBodyOverflow = '';

    const isShellFullscreen = (shell) =>
      getNativeFullscreenElement() === shell || shell.classList.contains('is-fullscreen-fallback');

    const ensureDemoIframeLoaded = (shell) => {
      const iframe = shell.querySelector('iframe[data-demo-src]');
      if (iframe && !iframe.getAttribute('src')) {
        iframe.setAttribute('src', iframe.getAttribute('data-demo-src'));
      }
    };

    const syncToggleButtons = (shell) => {
      const active = isShellFullscreen(shell);
      if (active) {
        ensureDemoIframeLoaded(shell);
      }
      const buttons = shell.querySelectorAll('[data-fullscreen-toggle]');
      buttons.forEach((button) => {
        if (button.classList.contains('demo-preview-stage')) {
          button.setAttribute('aria-pressed', active ? 'true' : 'false');
          return;
        }
        const defaultLabel = button.getAttribute('data-label-default') || 'Abrir ao vivo em tela cheia';
        button.textContent = active ? 'Sair da tela cheia' : defaultLabel;
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
        button.classList.toggle('is-active', active);
      });
    };

    const enterFallback = (shell) => {
      if (!shell.classList.contains('is-fullscreen-fallback')) {
        previousBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        shell.classList.add('is-fullscreen-fallback');
      }
      syncToggleButtons(shell);
    };

    const exitFallback = (shell, { restoreFocus = false } = {}) => {
      if (!shell.classList.contains('is-fullscreen-fallback')) {
        return;
      }
      shell.classList.remove('is-fullscreen-fallback');
      const anyFallbackOpen = document.querySelector('[data-scada-shell].is-fullscreen-fallback');
      if (!anyFallbackOpen) {
        document.body.style.overflow = previousBodyOverflow;
      }
      syncToggleButtons(shell);

      if (restoreFocus) {
        const toggle = shell.querySelector('[data-fullscreen-toggle]');
        if (toggle && typeof toggle.focus === 'function') {
          toggle.focus();
        }
      }
    };

    const enterNativeOrFallback = (shell) => {
      const requestFn = shell.requestFullscreen || shell.webkitRequestFullscreen;
      const canUseNative =
        typeof requestFn === 'function' &&
        document.fullscreenEnabled !== false &&
        document.webkitFullscreenEnabled !== false;

      if (!canUseNative) {
        enterFallback(shell);
        return;
      }

      try {
        const result = requestFn.call(shell);
        if (result && typeof result.then === 'function') {
          result
            .then(() => {
              if (getNativeFullscreenElement() === shell) {
                syncToggleButtons(shell);
              }
            })
            .catch(() => {
              enterFallback(shell);
            });
        }
        // Garante fallback caso requestFullscreen fique pendente ou seja ignorado pelo navegador/webview
        window.setTimeout(() => {
          if (getNativeFullscreenElement() !== shell && !shell.classList.contains('is-fullscreen-fallback')) {
            enterFallback(shell);
          } else {
            syncToggleButtons(shell);
          }
        }, 140);
      } catch (_err) {
        enterFallback(shell);
      }
    };

    const exitFullscreen = (shell) => {
      if (shell.classList.contains('is-fullscreen-fallback')) {
        exitFallback(shell);
        return;
      }

      if (getNativeFullscreenElement() === shell) {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exitFn === 'function') {
          try {
            const result = exitFn.call(document);
            if (result && typeof result.catch === 'function') {
              result.catch(() => {
                syncToggleButtons(shell);
              });
            }
          } catch (_err) {
            syncToggleButtons(shell);
          }
        }
      }
    };

    shells.forEach((shell) => {
      if (shell.dataset.fullscreenBound === 'true') {
        return;
      }
      shell.dataset.fullscreenBound = 'true';
      syncToggleButtons(shell);

      shell.addEventListener('click', (event) => {
        const toggle = event.target.closest('[data-fullscreen-toggle]');
        if (!toggle || !shell.contains(toggle)) {
          return;
        }

        if (isShellFullscreen(shell)) {
          exitFullscreen(shell);
        } else {
          enterNativeOrFallback(shell);
        }
      });
    });

    const handleNativeFullscreenChange = () => {
      shells.forEach((shell) => {
        if (getNativeFullscreenElement() === shell && shell.classList.contains('is-fullscreen-fallback')) {
          shell.classList.remove('is-fullscreen-fallback');
          document.body.style.overflow = previousBodyOverflow;
        }
        syncToggleButtons(shell);
      });
    };

    document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') {
        return;
      }

      const fallbackShells = Array.from(
        document.querySelectorAll('[data-scada-shell].is-fullscreen-fallback')
      );
      if (!fallbackShells.length) {
        return;
      }

      fallbackShells.forEach((shell) => {
        exitFallback(shell, { restoreFocus: true });
      });
    });
  }

  /**
   * Garante a existência de um <polyline> dentro do SVG [data-sim-chart="gen-kw"] e atualiza os pontos.
   * @param {HTMLElement} root
   * @param {number[]} historyKw
   */
  function updateGeneratorChart(root, historyKw) {
    const target = root.querySelector('[data-sim-chart="gen-kw"]');
    if (!target) {
      return;
    }

    let polyline = target.tagName.toLowerCase() === 'polyline'
      ? target
      : target.querySelector('polyline[data-sim-series]') || target.querySelector('polyline');

    if (!polyline) {
      if (!target.getAttribute('viewBox')) {
        target.setAttribute('viewBox', `0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`);
      }
      polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      polyline.setAttribute('data-sim-series', 'kw');
      polyline.setAttribute('fill', 'none');
      polyline.setAttribute('stroke', '#38BDF8');
      polyline.setAttribute('stroke-width', '2.5');
      polyline.setAttribute('stroke-linecap', 'round');
      polyline.setAttribute('stroke-linejoin', 'round');
      target.appendChild(polyline);
    }

    const topPad = 10;
    const bottomPad = 10;
    const usableHeight = CHART_HEIGHT - topPad - bottomPad;
    const count = historyKw.length;
    const divisor = Math.max(1, CHART_POINTS_COUNT - 1);

    const points = historyKw
      .map((kw, index) => {
        const x = ((index + (CHART_POINTS_COUNT - count)) / divisor) * CHART_WIDTH;
        const ratio = clamp(kw / GEN_NOMINAL_KW, 0, 1);
        const y = CHART_HEIGHT - bottomPad - ratio * usableHeight;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

    polyline.setAttribute('points', points);
  }

  /**
   * Inicializa a simulação em tempo real do Grupo Gerador USCA ([data-sim-module="gerador"]).
   */
  function initGeneratorSim() {
    const modules = document.querySelectorAll('[data-sim-module="gerador"]');
    if (!modules.length) {
      return;
    }

    modules.forEach((root) => {
      if (root.dataset.simBound === 'true') {
        return;
      }
      root.dataset.simBound = 'true';

      const initialHistory = Array.from({ length: CHART_POINTS_COUNT }, () =>
        Number(randomBetween(170, 182).toFixed(1))
      );

      const state = {
        mode: 'transfer', // Começa em carga para exibição viva imediata
        paused: false,
        fuelPct: 84.0,
        engineHours: 1428.4,
        oilTemp: 80.2,
        historyKw: initialHistory,
      };

      const btnNormal = root.querySelector('[data-gen-action="normal"]');
      const btnTransfer = root.querySelector('[data-gen-action="transfer"]');
      const btnPause = root.querySelector('[data-gen-action="toggle-pause"]');

      const syncControls = () => {
        const isNormal = state.mode === 'normal';
        const isTransfer = state.mode === 'transfer';

        if (btnNormal) {
          btnNormal.classList.toggle('is-active', isNormal);
          btnNormal.setAttribute('aria-pressed', isNormal ? 'true' : 'false');
        }
        if (btnTransfer) {
          btnTransfer.classList.toggle('is-active', isTransfer);
          btnTransfer.setAttribute('aria-pressed', isTransfer ? 'true' : 'false');
        }
        if (btnPause) {
          btnPause.textContent = state.paused ? 'Retomar simulação' : 'Pausar simulação';
          btnPause.classList.toggle('is-active', state.paused);
          btnPause.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
        }
      };

      const updateAtsBadges = (crdActive) => {
        root.querySelectorAll('[data-sim-badge="crd"]').forEach((el) => {
          el.classList.toggle('is-active', crdActive);
          el.classList.toggle('is-idle', !crdActive);
        });
        root.querySelectorAll('[data-sim-badge="cgr"]').forEach((el) => {
          el.classList.toggle('is-active', !crdActive);
          el.classList.toggle('is-idle', crdActive);
        });
      };

      const sampleAndRender = () => {
        const now = new Date();
        const latencyMs = Math.round(randomBetween(16, 25));

        setSimText(root, 'clock', formatTime(now));
        setSimText(root, 'latency', `${latencyMs} ms`);

        let currentKw = 0;

        if (state.mode === 'normal') {
          // Rede Normal (CRD Fechada / Gerador em Standby AUTO)
          const gridVab = Math.round(randomBetween(379, 382));
          const gridVbc = Math.round(randomBetween(378, 381));
          const gridVca = Math.round(randomBetween(379, 382));
          const gridFreq = randomBetween(59.98, 60.02);

          state.oilTemp = clamp(state.oilTemp - 0.6, 38.0, 82.0);
          const standbyTemp = state.oilTemp <= 38.4 ? 38 : Math.round(state.oilTemp);

          setSimText(root, 'mode-badge', 'AUTO · STANDBY');
          setSimText(root, 'status-banner', 'Rede em carga (CRD) · Gerador em espera');
          setSimText(root, 'crd-state', 'FECHADA');
          setSimText(root, 'cgr-state', 'ABERTA');
          updateAtsBadges(true);

          setSimText(root, 'grid-vab', `${gridVab} V`);
          setSimText(root, 'grid-vbc', `${gridVbc} V`);
          setSimText(root, 'grid-vca', `${gridVca} V`);
          setSimText(root, 'grid-freq', `${formatPtBr(gridFreq, 2)} Hz`);

          setSimText(root, 'gen-vab', '0 V');
          setSimText(root, 'gen-vbc', '0 V');
          setSimText(root, 'gen-vca', '0 V');
          setSimText(root, 'gen-freq', '0,0 Hz');

          setSimText(root, 'gen-ia', '0 A');
          setSimText(root, 'gen-ib', '0 A');
          setSimText(root, 'gen-ic', '0 A');

          setSimText(root, 'gen-kw', '0,0 kW');
          setSimText(root, 'gen-kva', '0,0 kVA');
          setSimText(root, 'gen-fp', '0,00');
          setSimText(root, 'gen-load-pct', '0%');
          setSimStyle(root, 'gen-load-bar', 'width', '0%');

          setSimText(root, 'eng-rpm', '0 RPM');
          setSimText(root, 'eng-oil', '0 kPa');
          setSimText(root, 'eng-temp', `${standbyTemp} °C`);
          setSimText(root, 'eng-fuel', `${formatPtBr(state.fuelPct, 1)}%`);
          setSimStyle(root, 'eng-fuel-bar', 'width', `${state.fuelPct.toFixed(1)}%`);
          setSimText(root, 'eng-batt', '27,2 V');
          setSimText(root, 'eng-hours', `${formatPtBr(state.engineHours, 1)} h`);

          currentKw = 0;
        } else {
          // Queda de Rede / Gerador Assumindo Carga (CGR Fechada)
          const genVab = Math.round(randomBetween(379, 382));
          const genVbc = Math.round(randomBetween(378, 382));
          const genVca = Math.round(randomBetween(379, 381));
          const genFreq = randomBetween(59.97, 60.03);

          const ia = Math.round(randomBetween(238, 263));
          const ib = Math.round(randomBetween(235, 265));
          const ic = Math.round(randomBetween(237, 262));

          const avgV = (genVab + genVbc + genVca) / 3;
          const avgI = (ia + ib + ic) / 3;
          const fp = randomBetween(0.91, 0.93);
          const rawKva = (Math.sqrt(3) * avgV * avgI) / 1000;
          const kva = clamp(rawKva, 185, 204);
          const kw = clamp(kva * fp, 168, 186);
          const loadPct = Math.round((kw / GEN_NOMINAL_KW) * 100);

          const rpm = Math.round(randomBetween(1797, 1803));
          const oilKpa = Math.round(randomBetween(420, 445));
          state.oilTemp = clamp(
            state.oilTemp < 79 ? state.oilTemp + 2.5 : randomBetween(79, 82),
            38,
            82
          );
          const battV = randomBetween(27.7, 27.9);

          // Consumo lento de combustível e avanço de horímetro em carga
          state.fuelPct = state.fuelPct <= 18 ? 84.0 : Math.max(0, state.fuelPct - 0.008);
          state.engineHours += 1 / 3600;

          setSimText(root, 'mode-badge', 'AUTO · EM CARGA');
          setSimText(root, 'status-banner', 'Gerador em carga (CGR) · Operação nominal');
          setSimText(root, 'crd-state', 'ABERTA');
          setSimText(root, 'cgr-state', 'FECHADA');
          updateAtsBadges(false);

          setSimText(root, 'grid-vab', '0 V');
          setSimText(root, 'grid-vbc', '0 V');
          setSimText(root, 'grid-vca', '0 V');
          setSimText(root, 'grid-freq', '0,0 Hz');

          setSimText(root, 'gen-vab', `${genVab} V`);
          setSimText(root, 'gen-vbc', `${genVbc} V`);
          setSimText(root, 'gen-vca', `${genVca} V`);
          setSimText(root, 'gen-freq', `${formatPtBr(genFreq, 2)} Hz`);

          setSimText(root, 'gen-ia', `${ia} A`);
          setSimText(root, 'gen-ib', `${ib} A`);
          setSimText(root, 'gen-ic', `${ic} A`);

          setSimText(root, 'gen-kw', `${formatPtBr(kw, 1)} kW`);
          setSimText(root, 'gen-kva', `${formatPtBr(kva, 1)} kVA`);
          setSimText(root, 'gen-fp', formatPtBr(fp, 2));
          setSimText(root, 'gen-load-pct', `${loadPct}%`);
          setSimStyle(root, 'gen-load-bar', 'width', `${clamp(loadPct, 0, 100)}%`);

          setSimText(root, 'eng-rpm', `${rpm} RPM`);
          setSimText(root, 'eng-oil', `${oilKpa} kPa`);
          setSimText(root, 'eng-temp', `${Math.round(state.oilTemp)} °C`);
          setSimText(root, 'eng-fuel', `${formatPtBr(state.fuelPct, 1)}%`);
          setSimStyle(root, 'eng-fuel-bar', 'width', `${state.fuelPct.toFixed(1)}%`);
          setSimText(root, 'eng-batt', `${formatPtBr(battV, 1)} V`);
          setSimText(root, 'eng-hours', `${formatPtBr(state.engineHours, 1)} h`);

          currentKw = Number(kw.toFixed(1));
        }

        state.historyKw.push(currentKw);
        if (state.historyKw.length > CHART_POINTS_COUNT) {
          state.historyKw.shift();
        }
        updateGeneratorChart(root, state.historyKw);
      };

      root.addEventListener('click', (event) => {
        const actionBtn = event.target.closest('[data-gen-action]');
        if (!actionBtn || !root.contains(actionBtn)) {
          return;
        }

        const action = actionBtn.getAttribute('data-gen-action');
        if (action === 'normal') {
          state.mode = 'normal';
          syncControls();
          sampleAndRender();
        } else if (action === 'transfer') {
          state.mode = 'transfer';
          syncControls();
          sampleAndRender();
        } else if (action === 'toggle-pause') {
          state.paused = !state.paused;
          syncControls();
        }
      });

      syncControls();
      sampleAndRender();

      window.setInterval(() => {
        if (!state.paused) {
          sampleAndRender();
        }
      }, POLL_INTERVAL_MS);
    });
  }

  /**
   * Inicializa a simulação em tempo real dos Reservatórios e Bombas CLP ([data-sim-module="reservatorios"]).
   */
  function initReservoirsSim() {
    const modules = document.querySelectorAll('[data-sim-module="reservatorios"]');
    if (!modules.length) {
      return;
    }

    modules.forEach((root) => {
      if (root.dataset.simBound === 'true') {
        return;
      }
      root.dataset.simBound = 'true';

      const state = {
        maintLocal: false,
        tk1: {
          level: 76.0,
          filling: true,
          activePump: 'a', // 'a' | 'b'
          pumping: true,
          cycles: { a: 102, b: 0 },
        },
        poco: {
          on: true,
          cycle: 54,
        },
        tk2: {
          level: 69.0,
          filling: true,
          activePump: 'c', // 'c' | 'd'
          pumping: true,
          cycles: { c: 138, d: 0 },
        },
      };

      const logList = root.querySelector('[data-sim-log="reservatorios"]');
      if (logList && !logList.hasAttribute('aria-live')) {
        logList.setAttribute('aria-live', 'polite');
      }

      const appendLog = (message) => {
        if (!logList) {
          return;
        }
        const item = document.createElement('li');
        item.textContent = `${formatTime()} — ${message}`;
        logList.prepend(item);

        while (logList.children.length > MAX_LOG_ITEMS) {
          logList.removeChild(logList.lastElementChild);
        }
      };

      const updatePumpCard = (pumpId, isOn, standbyLabel = 'RESERVA') => {
        root.querySelectorAll(`[data-pump-card="${pumpId}"]`).forEach((card) => {
          card.classList.toggle('is-on', isOn);
          card.classList.toggle('is-off', !isOn);
        });
        setSimText(root, `pump-${pumpId}-state`, isOn ? 'EM OPERAÇÃO' : standbyLabel);
      };

      const btnPoco = root.querySelector('[data-res-action="toggle-poco"]');
      const btnMaint = root.querySelector('[data-res-action="toggle-maint"]');

      const syncControls = () => {
        if (btnPoco) {
          btnPoco.classList.toggle('is-active', state.poco.on);
          btnPoco.setAttribute('aria-pressed', state.poco.on ? 'true' : 'false');
        }
        if (btnMaint) {
          btnMaint.classList.toggle('is-active', state.maintLocal);
          btnMaint.setAttribute('aria-pressed', state.maintLocal ? 'true' : 'false');
          btnMaint.textContent = state.maintLocal
            ? 'Desativar manutenção IHM (V4.0)'
            : 'Modo manutenção IHM (V4.0)';
        }
      };

      const render = () => {
        const now = new Date();
        setSimText(root, 'clock', formatTime(now));
        setSimText(root, 'clp1-latency', `${Math.round(randomBetween(12, 19))} ms`);
        setSimText(root, 'clp2-latency', `${Math.round(randomBetween(14, 22))} ms`);

        // Reservatório 1 (CLP 1)
        const tk1Pct = Math.round(state.tk1.level);
        setSimText(root, 'tk1-level', `${tk1Pct}%`);
        setSimStyle(root, 'tk1-water', 'height', `${clamp(tk1Pct, 0, 100)}%`);
        setSimText(root, 'tk1-boia-min', tk1Pct >= 60 ? 'OK (Normal)' : 'Abaixo mínima');
        setSimText(root, 'tk1-boia-crit', tk1Pct >= 30 ? 'OK' : 'CRÍTICO');
        setSimText(root, 'tk1-fase', 'OK · 380 V');
        setSimText(
          root,
          'tk1-maint-state',
          state.maintLocal ? 'MANUTENÇÃO IHM (V4.0) · BLOQUEIO REMOTO' : 'REMOTO LIBERADO · AUTO'
        );

        const pumpAOn = !state.maintLocal && state.tk1.pumping && state.tk1.activePump === 'a';
        const pumpBOn = !state.maintLocal && state.tk1.pumping && state.tk1.activePump === 'b';
        const pocoOn = !state.maintLocal && state.poco.on;

        updatePumpCard('a', pumpAOn, state.maintLocal ? 'BLOQ. MANUT.' : 'RESERVA');
        updatePumpCard('b', pumpBOn, state.maintLocal ? 'BLOQ. MANUT.' : 'RESERVA');
        updatePumpCard('poco', pocoOn, state.maintLocal ? 'BLOQ. MANUT.' : 'DESLIGADA');

        setSimText(root, 'pump-a-cycle', formatCycle(state.tk1.cycles.a));
        setSimText(root, 'pump-b-cycle', formatCycle(state.tk1.cycles.b));
        setSimText(root, 'pump-poco-cycle', formatCycle(state.poco.cycle));

        // Reservatório 2 (CLP 2)
        const tk2Pct = Math.round(state.tk2.level);
        setSimText(root, 'tk2-level', `${tk2Pct}%`);
        setSimStyle(root, 'tk2-water', 'height', `${clamp(tk2Pct, 0, 100)}%`);
        setSimText(root, 'tk2-boia-min', tk2Pct >= 56 ? 'OK (Normal)' : 'Abaixo mínima');
        setSimText(root, 'tk2-boia-crit', tk2Pct >= 30 ? 'OK' : 'CRÍTICO');
        setSimText(root, 'tk2-fase', 'OK · 380 V');

        const pumpCOn = state.tk2.pumping && state.tk2.activePump === 'c';
        const pumpDOn = state.tk2.pumping && state.tk2.activePump === 'd';

        updatePumpCard('c', pumpCOn, 'RESERVA');
        updatePumpCard('d', pumpDOn, 'RESERVA');

        setSimText(root, 'pump-c-cycle', formatCycle(state.tk2.cycles.c));
        setSimText(root, 'pump-d-cycle', formatCycle(state.tk2.cycles.d));
      };

      const step = () => {
        // CLP 1 — Reservatório 1
        if (state.maintLocal) {
          // Em manutenção local (V4.0), bombas do CLP 1 permanecem paradas e há consumo suave
          state.tk1.level = clamp(state.tk1.level - randomBetween(0.2, 0.35), 58, 88);
        } else if (state.tk1.pumping) {
          const active = state.tk1.activePump;
          state.tk1.cycles[active] += 1;
          state.tk1.level = clamp(state.tk1.level + randomBetween(0.42, 0.68), 58, 88);

          if (state.tk1.level >= 88) {
            state.tk1.pumping = false;
            state.tk1.cycles[active] = 0;
            const label = active === 'a' ? 'Bomba A' : 'Bomba B';
            appendLog(`CLP 1 · TK1 atingiu 88% — ${label} desligada (consumo)`);
          }
        } else {
          state.tk1.level = clamp(state.tk1.level - randomBetween(0.35, 0.55), 58, 88);

          if (state.tk1.level < 62) {
            state.tk1.activePump = state.tk1.activePump === 'a' ? 'b' : 'a';
            state.tk1.pumping = true;
            state.tk1.cycles[state.tk1.activePump] = 0;
            const label = state.tk1.activePump === 'a' ? 'Bomba A' : 'Bomba B';
            appendLog(`CLP 1 · Rodízio automático TK1 (${Math.round(state.tk1.level)}%): ${label} acionada`);
          }
        }

        // CLP 1 — Bomba do Poço (reposição automática por demanda de captação)
        if (!state.maintLocal) {
          if (state.poco.on) {
            state.poco.cycle += 1;
            if (state.tk1.level >= 86 && state.poco.cycle >= 25) {
              state.poco.on = false;
              state.poco.cycle = 0;
              appendLog('CLP 1 · Captação estabilizada — Bomba do Poço desligada');
            }
          } else if (state.tk1.level <= 64) {
            state.poco.on = true;
            state.poco.cycle = 0;
            appendLog('CLP 1 · Demanda de captação — Bomba do Poço acionada');
          }
        }

        // CLP 2 — Reservatório 2 (independente do CLP 1)
        if (state.tk2.pumping) {
          const active = state.tk2.activePump;
          state.tk2.cycles[active] += 1;
          state.tk2.level = clamp(state.tk2.level + randomBetween(0.4, 0.65), 54, 86);

          if (state.tk2.level >= 86) {
            state.tk2.pumping = false;
            state.tk2.cycles[active] = 0;
            const label = active === 'c' ? 'Bomba C' : 'Bomba D';
            appendLog(`CLP 2 · TK2 atingiu 86% — ${label} desligada (consumo)`);
          }
        } else {
          state.tk2.level = clamp(state.tk2.level - randomBetween(0.35, 0.55), 54, 86);

          if (state.tk2.level < 58) {
            state.tk2.activePump = state.tk2.activePump === 'c' ? 'd' : 'c';
            state.tk2.pumping = true;
            state.tk2.cycles[state.tk2.activePump] = 0;
            const label = state.tk2.activePump === 'c' ? 'Bomba C' : 'Bomba D';
            appendLog(`CLP 2 · Rodízio automático TK2 (${Math.round(state.tk2.level)}%): ${label} acionada`);
          }
        }

        syncControls();
        render();
      };

      root.addEventListener('click', (event) => {
        const actionBtn = event.target.closest('[data-res-action]');
        if (!actionBtn || !root.contains(actionBtn)) {
          return;
        }

        const action = actionBtn.getAttribute('data-res-action');

        if (action === 'swap-tk1') {
          if (state.maintLocal) {
            appendLog('CLP 1 · Comando remoto bloqueado — IHM local em Manutenção (V4.0)');
            return;
          }
          const prev = state.tk1.activePump;
          state.tk1.cycles[prev] = 0;
          state.tk1.activePump = prev === 'a' ? 'b' : 'a';
          state.tk1.pumping = true;
          state.tk1.cycles[state.tk1.activePump] = 0;
          const label = state.tk1.activePump === 'a' ? 'Bomba A' : 'Bomba B';
          appendLog(`CLP 1 · Rodízio manual TK1: ${label} em operação`);
          syncControls();
          render();
        } else if (action === 'toggle-poco') {
          if (state.maintLocal) {
            appendLog('CLP 1 · Comando do Poço bloqueado — IHM local em Manutenção (V4.0)');
            return;
          }
          state.poco.on = !state.poco.on;
          state.poco.cycle = 0;
          appendLog(
            state.poco.on
              ? 'CLP 1 · Bomba do Poço acionada via comando remoto'
              : 'CLP 1 · Bomba do Poço desligada via comando remoto'
          );
          syncControls();
          render();
        } else if (action === 'swap-tk2') {
          const prev = state.tk2.activePump;
          state.tk2.cycles[prev] = 0;
          state.tk2.activePump = prev === 'c' ? 'd' : 'c';
          state.tk2.pumping = true;
          state.tk2.cycles[state.tk2.activePump] = 0;
          const label = state.tk2.activePump === 'c' ? 'Bomba C' : 'Bomba D';
          appendLog(`CLP 2 · Rodízio manual TK2: ${label} em operação`);
          syncControls();
          render();
        } else if (action === 'toggle-maint') {
          state.maintLocal = !state.maintLocal;
          if (state.maintLocal) {
            state.tk1.cycles.a = 0;
            state.tk1.cycles.b = 0;
            state.poco.cycle = 0;
            appendLog('CLP 1 · Modo Manutenção IHM Local (V4.0) ATIVO — comandos remotos bloqueados');
          } else {
            appendLog('CLP 1 · Modo Manutenção IHM Local (V4.0) desativado — operação automática');
          }
          syncControls();
          render();
        }
      });

      if (logList && logList.children.length === 0) {
        appendLog('CLP 1 & CLP 2 · Polling Modbus TCP conectado (TK1 Bomba A / TK2 Bomba C)');
      }

      syncControls();
      render();

      window.setInterval(step, POLL_INTERVAL_MS);
    });
  }

  function init() {
    initFullscreen();
    initGeneratorSim();
    initReservoirsSim();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
