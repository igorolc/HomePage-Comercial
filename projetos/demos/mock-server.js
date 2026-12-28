(() => {
  'use strict';

  const isGeradorPage = window.location.pathname.toLowerCase().includes('gerador.html');
  const demoRole = isGeradorPage ? 'operator_generator' : 'operator_pump';
  const demoUser = {
    id: 'demo-visitor',
    name: 'Visitante (Demo)',
    email: 'demo@igorcosta.eng.br',
    role: demoRole,
  };

  const NOMINAL_KW = 276;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  // Estado vivo compartilhado (formato exato de telemetry.types.ts)
  const sim = {
    tick: 0,
    genRunning: true,
    genMode: 'AUTO', // 'AUTO' | 'MANUAL' | 'STOP' | 'TEST'
    crdClosed: false,
    cgrClosed: true,
    fuelPct: 84.2,
    hourmeter: 1428.4,
    startCount: 47,
    energyKwh: 38420.5,
    coolantTemp: 80.4,
    oilPressure: 432,
    powerStats: {
      allTimePeakKw: 214.6,
      allTimePeakPercent: 77.8,
      allTimePeakTimestamp: new Date(Date.now() - 86400000 * 6).toISOString(),
      currentCyclePeakKw: 184.2,
      currentCyclePeakPercent: 66.7,
      currentCyclePeakTimestamp: new Date(Date.now() - 180000).toISOString(),
      overallAvgKw: 158.4,
      overallAvgPercent: 57.4,
      totalSamples: 1420,
    },
    clp1: {
      releFaltaFase: false,
      boiaNivelMinimo: false,
      boiaNivelCritico: false,
      boiaNivelMaximo: false,
      termicos: { bombaA: false, bombaB: false, bombaPoco: false },
      statusOperacional: { bombaA: true, bombaB: false, bombaPoco: true },
      modoAutomatico: true,
      modoAutomaticoPoco: true,
      modoManutencao: false,
      bombasDesabilitadas: { bombaA: false, bombaB: false, bombaPoco: false },
      termicosDesativados: { bombaA: false, bombaB: false, bombaPoco: false },
    },
    clp2: {
      releFaltaFase: false,
      boiaNivelMinimo: false,
      boiaNivelCritico: false,
      boiaNivelEstouro: false,
      termicos: { bombaA: false, bombaB: false },
      statusOperacional: { bombaA: true, bombaB: false },
      modoAutomatico: true,
      modoManutencao: false,
      bombasDesabilitadas: { bombaA: false, bombaB: false },
      termicosDesativados: { bombaA: false, bombaB: false },
    },
    events: [
      {
        id: 104,
        timestamp: new Date(Date.now() - 120000).toISOString(),
        created_at: new Date(Date.now() - 120000).toISOString(),
        node_id: 'usca',
        nodeId: 'usca',
        pump_id: 'usca_gerador',
        pump_name: 'Grupo Gerador (USCA)',
        systemId: 'usca_gerador',
        event_type: 'STARTED',
        eventType: 'STARTED',
        status: 'EM OPERAÇÃO',
        severity: 'info',
        details: 'Grupo gerador em operação nominal (CGR fechada · carga estável)',
        message: 'Grupo gerador em operação nominal (CGR fechada · carga estável)',
      },
      {
        id: 103,
        timestamp: new Date(Date.now() - 360000).toISOString(),
        created_at: new Date(Date.now() - 360000).toISOString(),
        node_id: 'clp1',
        nodeId: 'clp1',
        pump_id: 'bombaA',
        pump_name: 'Bomba A (TK-101)',
        systemId: 'group_tk1',
        event_type: 'STARTED',
        eventType: 'STARTED',
        status: 'LIGADA',
        severity: 'info',
        details: 'Reservatório 1 — Bomba A acionada em modo automático',
        message: 'Reservatório 1 — Bomba A acionada em modo automático',
      },
      {
        id: 102,
        timestamp: new Date(Date.now() - 540000).toISOString(),
        created_at: new Date(Date.now() - 540000).toISOString(),
        node_id: 'clp2',
        nodeId: 'clp2',
        pump_id: 'bombaA',
        pump_name: 'Bomba C (TK-102)',
        systemId: 'group_tk2',
        event_type: 'STARTED',
        eventType: 'STARTED',
        status: 'LIGADA',
        severity: 'info',
        details: 'Reservatório 2 — Bomba C acionada em rodízio automático',
        message: 'Reservatório 2 — Bomba C acionada em rodízio automático',
      },
      {
        id: 101,
        timestamp: new Date(Date.now() - 900000).toISOString(),
        created_at: new Date(Date.now() - 900000).toISOString(),
        node_id: 'clp1',
        nodeId: 'clp1',
        pump_id: 'bombaPoco',
        pump_name: 'Bomba do Poço (P-001)',
        systemId: 'clp1_bombaPoco',
        event_type: 'STARTED',
        eventType: 'STARTED',
        status: 'LIGADA',
        severity: 'info',
        details: 'Bomba do Poço acionada para reposição de captação',
        message: 'Bomba do Poço acionada para reposição de captação',
      },
    ],
  };

  function buildUscaTelemetry() {
    if (sim.genRunning) {
      const vab = Number(rand(379.2, 381.8).toFixed(1));
      const vbc = Number(rand(378.8, 381.4).toFixed(1));
      const vca = Number(rand(379.5, 382.1).toFixed(1));
      const freq = Number(rand(59.96, 60.04).toFixed(2));
      const ia = Number(rand(238, 264).toFixed(1));
      const ib = Number(rand(235, 262).toFixed(1));
      const ic = Number(rand(237, 265).toFixed(1));
      const fp = Number(rand(0.91, 0.93).toFixed(2));
      const avgV = (vab + vbc + vca) / 3;
      const avgI = (ia + ib + ic) / 3;
      const kva = Number(((Math.sqrt(3) * avgV * avgI) / 1000).toFixed(1));
      const kw = Number((kva * fp).toFixed(1));
      const kvar = Number(Math.sqrt(Math.max(0, kva * kva - kw * kw)).toFixed(1));
      const pct = Number(((kw / NOMINAL_KW) * 100).toFixed(1));

      sim.fuelPct = sim.fuelPct <= 25 ? 84.2 : Number((sim.fuelPct - 0.005).toFixed(2));
      sim.hourmeter = Number((sim.hourmeter + 1 / 3600).toFixed(2));
      sim.energyKwh = Number((sim.energyKwh + kw / 3600).toFixed(2));
      sim.coolantTemp = Number(clamp(sim.coolantTemp < 79 ? sim.coolantTemp + 1.8 : rand(79.4, 81.6), 38, 84).toFixed(1));
      sim.oilPressure = Math.round(rand(424, 444));

      if (kw > sim.powerStats.currentCyclePeakKw) {
        sim.powerStats.currentCyclePeakKw = kw;
        sim.powerStats.currentCyclePeakPercent = pct;
        sim.powerStats.currentCyclePeakTimestamp = new Date().toISOString();
      }

      return {
        mains: {
          voltageLine: sim.crdClosed
            ? { vab: 380.4, vbc: 379.8, vca: 380.9 }
            : { vab: 0, vbc: 0, vca: 0 },
          voltagePhase: sim.crdClosed
            ? { van: 219.6, vbn: 219.3, vcn: 220.0 }
            : { van: 0, vbn: 0, vcn: 0 },
          frequency: sim.crdClosed ? 60.0 : 0,
          normal: sim.crdClosed,
        },
        genset: {
          voltageLine: { vab, vbc, vca },
          voltagePhase: {
            van: Number((vab / Math.sqrt(3)).toFixed(1)),
            vbn: Number((vbc / Math.sqrt(3)).toFixed(1)),
            vcn: Number((vca / Math.sqrt(3)).toFixed(1)),
          },
          frequency: freq,
          current: sim.cgrClosed ? { ia, ib, ic } : { ia: 0, ib: 0, ic: 0 },
          powerActiveKw: sim.cgrClosed ? kw : 0,
          powerReactiveKvar: sim.cgrClosed ? kvar : 0,
          powerApparentKva: sim.cgrClosed ? kva : 0,
          powerFactor: sim.cgrClosed ? fp : 1.0,
          powerPercent: sim.cgrClosed ? pct : 0,
          nominalPowerKw: NOMINAL_KW,
          energyKwh: sim.energyKwh,
          normal: true,
        },
        engine: {
          rpm: Math.round(rand(1797, 1803)),
          oilPressureKpa: sim.oilPressure,
          coolantTempC: sim.coolantTemp,
          fuelLevelPercent: Number(sim.fuelPct.toFixed(1)),
          batteryVoltage: Number(rand(27.7, 27.9).toFixed(1)),
          chargerVoltageDPlus: Number(rand(27.8, 28.0).toFixed(1)),
          hourmeterHours: Number(sim.hourmeter.toFixed(1)),
          startCount: sim.startCount,
        },
        ats: {
          crdClosed: sim.crdClosed,
          cgrClosed: sim.cgrClosed,
        },
        alarms: { warnings: [], shutdowns: [], trips: [] },
        operatingMode: sim.genMode,
      };
    }

    // Gerador parado / Rede Concessionária normal
    const mvab = Number(rand(379.0, 381.9).toFixed(1));
    const mvbc = Number(rand(378.5, 381.2).toFixed(1));
    const mvca = Number(rand(379.2, 382.0).toFixed(1));
    const mfreq = Number(rand(59.98, 60.02).toFixed(2));
    sim.coolantTemp = Number(clamp(sim.coolantTemp - 0.5, 38.0, 82.0).toFixed(1));

    return {
      mains: {
        voltageLine: { vab: mvab, vbc: mvbc, vca: mvca },
        voltagePhase: {
          van: Number((mvab / Math.sqrt(3)).toFixed(1)),
          vbn: Number((mvbc / Math.sqrt(3)).toFixed(1)),
          vcn: Number((mvca / Math.sqrt(3)).toFixed(1)),
        },
        frequency: mfreq,
        normal: true,
      },
      genset: {
        voltageLine: { vab: 0, vbc: 0, vca: 0 },
        voltagePhase: { van: 0, vbn: 0, vcn: 0 },
        frequency: 0,
        current: { ia: 0, ib: 0, ic: 0 },
        powerActiveKw: 0,
        powerReactiveKvar: 0,
        powerApparentKva: 0,
        powerFactor: 0,
        powerPercent: 0,
        nominalPowerKw: NOMINAL_KW,
        energyKwh: sim.energyKwh,
        normal: false,
      },
      engine: {
        rpm: 0,
        oilPressureKpa: 0,
        coolantTempC: sim.coolantTemp,
        fuelLevelPercent: Number(sim.fuelPct.toFixed(1)),
        batteryVoltage: 27.2,
        chargerVoltageDPlus: 27.2,
        hourmeterHours: Number(sim.hourmeter.toFixed(1)),
        startCount: sim.startCount,
      },
      ats: {
        crdClosed: sim.crdClosed,
        cgrClosed: false,
      },
      alarms: { warnings: [], shutdowns: [], trips: [] },
      operatingMode: sim.genMode,
    };
  }

  function buildSnapshot() {
    const nowIso = new Date().toISOString();
    return {
      timestamp: nowIso,
      systemHealth: {
        clp1: { connected: true, state: 'CONNECTED', rttMs: Math.round(rand(11, 18)), lastUpdate: nowIso, errorCount: 0 },
        clp2: { connected: true, state: 'CONNECTED', rttMs: Math.round(rand(12, 20)), lastUpdate: nowIso, errorCount: 0 },
        usca: { connected: true, state: 'CONNECTED', rttMs: Math.round(rand(16, 24)), lastUpdate: nowIso, errorCount: 0 },
      },
      telemetry: {
        reservatorio1: JSON.parse(JSON.stringify(sim.clp1)),
        reservatorio2: JSON.parse(JSON.stringify(sim.clp2)),
        usca: buildUscaTelemetry(),
      },
    };
  }

  function buildAnalytics() {
    return {
      success: true,
      analytics: {
        group_tk1: {
          currentState: sim.clp1.statusOperacional.bombaA || sim.clp1.statusOperacional.bombaB ? 'ON' : 'OFF',
          currentDurationSeconds: 185 + sim.tick,
          avgOnSeconds: 420,
          avgOffSeconds: 610,
          cyclesToday: 14,
          anomaly: false,
        },
        group_tk2: {
          currentState: sim.clp2.statusOperacional.bombaA || sim.clp2.statusOperacional.bombaB ? 'ON' : 'OFF',
          currentDurationSeconds: 140 + sim.tick,
          avgOnSeconds: 380,
          avgOffSeconds: 540,
          cyclesToday: 11,
          anomaly: false,
        },
        clp1_bombaPoco: {
          currentState: sim.clp1.statusOperacional.bombaPoco ? 'ON' : 'OFF',
          currentDurationSeconds: 95 + sim.tick,
          avgOnSeconds: 310,
          avgOffSeconds: 720,
          cyclesToday: 8,
          anomaly: false,
        },
        usca_gerador: {
          currentState: sim.genRunning ? 'ON' : 'OFF',
          currentDurationSeconds: 620 + sim.tick,
          activations7d: 2,
          hours7d: 3.4,
          activations30d: 6,
          hours30d: 11.8,
        },
      },
      generatorAnalytics: {
        currentState: sim.genRunning ? 'ON' : 'OFF',
        currentDurationSeconds: 620 + sim.tick,
        activations7d: 2,
        hours7d: 3.4,
        activations30d: 6,
        hours30d: 11.8,
      },
    };
  }

  // =========================================================================
  // MOCK SOCKET.IO CLIENT (window.io)
  // =========================================================================
  const sockets = [];

  function emitAll(event, payload) {
    sockets.forEach((s) => s._dispatch(event, payload));
  }

  function pushEvent(nodeId, systemId, eventType, message) {
    const nowIso = new Date().toISOString();
    const mappedType = eventType === 'PUMP_ON' || eventType === 'GENERATOR_STARTED' ? 'STARTED' : 'STOPPED';
    const rec = {
      id: Date.now(),
      timestamp: nowIso,
      created_at: nowIso,
      node_id: nodeId,
      nodeId,
      pump_id: systemId,
      pump_name: systemId,
      systemId,
      event_type: mappedType,
      eventType: mappedType,
      status: mappedType === 'STARTED' ? 'LIGADA' : 'DESLIGADA',
      severity: 'info',
      details: message,
      message,
    };
    sim.events.unshift(rec);
    if (sim.events.length > 30) sim.events.pop();
    emitAll('pump:event', rec);
  }

  window.io = function mockIo() {
    const listeners = {};
    const socket = {
      connected: true,
      id: 'demo-socket-01',
      on(event, cb) {
        if (!listeners[event]) listeners[event] = [];
        listeners[event].push(cb);
        return socket;
      },
      off(event, cb) {
        if (!listeners[event]) return socket;
        listeners[event] = cb ? listeners[event].filter((fn) => fn !== cb) : [];
        return socket;
      },
      emit() {
        return socket;
      },
      _dispatch(event, payload) {
        (listeners[event] || []).forEach((fn) => {
          try {
            fn(payload);
          } catch (_) {}
        });
      },
    };

    sockets.push(socket);

    window.setTimeout(() => {
      socket._dispatch('connect');
      socket._dispatch('telemetry:snapshot', buildSnapshot());
      socket._dispatch('analytics:update', buildAnalytics().analytics);
    }, 80);

    return socket;
  };

  // Loop de simulação ao vivo (1000 ms)
  window.setInterval(() => {
    sim.tick += 1;

    // Alternância automática sutil das bombas a cada ~18s para a interface CLP ficar viva
    if (sim.tick % 18 === 0 && !sim.clp1.modoManutencao && sim.clp1.modoAutomatico) {
      const wasA = sim.clp1.statusOperacional.bombaA;
      sim.clp1.statusOperacional.bombaA = !wasA;
      sim.clp1.statusOperacional.bombaB = wasA;
      pushEvent(
        'clp1',
        'group_tk1',
        'PUMP_ON',
        `Reservatório 1 — Rodízio automático: ${sim.clp1.statusOperacional.bombaA ? 'Bomba A' : 'Bomba B'} em operação`
      );
    }

    if (sim.tick % 24 === 0 && !sim.clp2.modoManutencao && sim.clp2.modoAutomatico) {
      const wasC = sim.clp2.statusOperacional.bombaA;
      sim.clp2.statusOperacional.bombaA = !wasC;
      sim.clp2.statusOperacional.bombaB = wasC;
      pushEvent(
        'clp2',
        'group_tk2',
        'PUMP_ON',
        `Reservatório 2 — Rodízio automático: ${sim.clp2.statusOperacional.bombaA ? 'Bomba C' : 'Bomba D'} em operação`
      );
    }

    emitAll('telemetry:update', buildSnapshot());
  }, 1000);

  // =========================================================================
  // MOCK FETCH INTERCEPTOR PARA /api/...
  // =========================================================================
  function jsonResponse(body, status = 200) {
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      })
    );
  }

  function handleCommand(cmd) {
    switch (cmd) {
      case 'USCA_START_GMG':
        sim.genRunning = true;
        sim.cgrClosed = true;
        sim.crdClosed = false;
        sim.startCount += 1;
        pushEvent('usca', 'usca_gerador', 'GENERATOR_STARTED', 'Partida remota do Grupo Gerador (Demo)');
        break;
      case 'USCA_STOP_GMG':
        sim.genRunning = false;
        sim.cgrClosed = false;
        sim.crdClosed = true;
        sim.genMode = 'STOP';
        pushEvent('usca', 'usca_gerador', 'GENERATOR_STOPPED', 'Parada do Grupo Gerador · Rede assumindo carga (Demo)');
        break;
      case 'USCA_SET_AUTO':
        sim.genMode = 'AUTO';
        break;
      case 'USCA_SET_MANUAL':
        sim.genMode = 'MANUAL';
        break;
      case 'USCA_MANOBRA_CRD':
        sim.crdClosed = !sim.crdClosed;
        if (sim.crdClosed) sim.cgrClosed = false;
        break;
      case 'USCA_MANOBRA_CGR':
        if (sim.genRunning) {
          sim.cgrClosed = !sim.cgrClosed;
          if (sim.cgrClosed) sim.crdClosed = false;
        }
        break;
      case 'CLP1_SET_MODO_AUTO':
        sim.clp1.modoAutomatico = true;
        break;
      case 'CLP1_SET_MODO_MANUAL':
        sim.clp1.modoAutomatico = false;
        break;
      case 'CLP1_POCO_SET_MODO_AUTO':
        sim.clp1.modoAutomaticoPoco = true;
        break;
      case 'CLP1_POCO_SET_MODO_MANUAL':
        sim.clp1.modoAutomaticoPoco = false;
        break;
      case 'CLP1_BOMBA_A_LIGAR':
        sim.clp1.statusOperacional.bombaA = true;
        pushEvent('clp1', 'group_tk1', 'PUMP_ON', 'Bomba A ligada via comando remoto (Demo)');
        break;
      case 'CLP1_BOMBA_A_DESLIGAR':
        sim.clp1.statusOperacional.bombaA = false;
        pushEvent('clp1', 'group_tk1', 'PUMP_OFF', 'Bomba A desligada via comando remoto (Demo)');
        break;
      case 'CLP1_BOMBA_B_LIGAR':
        sim.clp1.statusOperacional.bombaB = true;
        pushEvent('clp1', 'group_tk1', 'PUMP_ON', 'Bomba B ligada via comando remoto (Demo)');
        break;
      case 'CLP1_BOMBA_B_DESLIGAR':
        sim.clp1.statusOperacional.bombaB = false;
        pushEvent('clp1', 'group_tk1', 'PUMP_OFF', 'Bomba B desligada via comando remoto (Demo)');
        break;
      case 'CLP1_BOMBA_POCO_LIGAR':
        sim.clp1.statusOperacional.bombaPoco = true;
        pushEvent('clp1', 'clp1_bombaPoco', 'PUMP_ON', 'Bomba do Poço ligada via comando remoto (Demo)');
        break;
      case 'CLP1_BOMBA_POCO_DESLIGAR':
        sim.clp1.statusOperacional.bombaPoco = false;
        pushEvent('clp1', 'clp1_bombaPoco', 'PUMP_OFF', 'Bomba do Poço desligada via comando remoto (Demo)');
        break;
      case 'CLP2_SET_MODO_AUTO':
        sim.clp2.modoAutomatico = true;
        break;
      case 'CLP2_SET_MODO_MANUAL':
        sim.clp2.modoAutomatico = false;
        break;
      case 'CLP2_BOMBA_A_LIGAR':
        sim.clp2.statusOperacional.bombaA = true;
        pushEvent('clp2', 'group_tk2', 'PUMP_ON', 'Bomba C ligada via comando remoto (Demo)');
        break;
      case 'CLP2_BOMBA_A_DESLIGAR':
        sim.clp2.statusOperacional.bombaA = false;
        pushEvent('clp2', 'group_tk2', 'PUMP_OFF', 'Bomba C desligada via comando remoto (Demo)');
        break;
      case 'CLP2_BOMBA_B_LIGAR':
        sim.clp2.statusOperacional.bombaB = true;
        pushEvent('clp2', 'group_tk2', 'PUMP_ON', 'Bomba D ligada via comando remoto (Demo)');
        break;
      case 'CLP2_BOMBA_B_DESLIGAR':
        sim.clp2.statusOperacional.bombaB = false;
        pushEvent('clp2', 'group_tk2', 'PUMP_OFF', 'Bomba D desligada via comando remoto (Demo)');
        break;
      default:
        break;
    }

    emitAll('telemetry:update', buildSnapshot());
  }

  const originalFetch = window.fetch.bind(window);

  window.fetch = function mockedFetch(input, init = {}) {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (!url.startsWith('/api/')) {
      return originalFetch(input, init);
    }

    if (url.startsWith('/api/auth/get-session')) {
      return jsonResponse({ session: { id: 'demo-session' }, user: demoUser });
    }

    if (url.startsWith('/api/auth/sign-out')) {
      return jsonResponse({ success: true });
    }

    if (url.startsWith('/api/v1/commands/execute')) {
      let command = 'UNKNOWN';
      try {
        const body = init.body ? JSON.parse(init.body) : {};
        command = body.command || 'UNKNOWN';
      } catch (_) {}
      handleCommand(command);
      return jsonResponse({
        success: true,
        transactionId: `demo-${Date.now()}`,
        command,
        nodeId: command.startsWith('USCA') ? 'usca' : command.startsWith('CLP2') ? 'clp2' : 'clp1',
        timestamp: new Date().toISOString(),
        message: 'Comando executado na simulação ao vivo',
      });
    }

    if (url.startsWith('/api/v1/history/generator/power-stats')) {
      return jsonResponse({ success: true, powerStats: sim.powerStats });
    }

    if (url.startsWith('/api/v1/history/generator/activation-stats')) {
      return jsonResponse({
        success: true,
        activationStats: { customCount: 4, customHours: 7.6 },
      });
    }

    if (url.startsWith('/api/v1/history/generator/stop-alert-settings')) {
      return jsonResponse({ success: true, settings: { enabled: true, thresholdMinutes: 15 } });
    }

    if (url.startsWith('/api/v1/history/pumps/analytics')) {
      return jsonResponse(buildAnalytics());
    }

    if (url.startsWith('/api/v1/history/pumps/settings')) {
      return jsonResponse({ success: true, settings: {} });
    }

    if (url.startsWith('/api/v1/history/pumps')) {
      return jsonResponse({
        success: true,
        events: sim.events,
        data: sim.events,
        total: sim.events.length,
        page: 1,
        totalPages: 1,
      });
    }

    if (url.startsWith('/api/v1/clp/signals/settings')) {
      return jsonResponse({
        success: true,
        settings: {
          clp1: {
            boiaNivelCriticoActiveHigh: true,
            termicoBombaAActiveHigh: true,
            termicoBombaBActiveHigh: true,
            termicoBombaPocoActiveHigh: true,
          },
          clp2: {
            boiaNivelCriticoActiveHigh: true,
            termicoBombaAActiveHigh: true,
            termicoBombaBActiveHigh: true,
          },
        },
      });
    }

    if (url.startsWith('/api/v1/notifications/')) {
      return jsonResponse({ success: true, linked: false, settings: {}, alerts: [] });
    }

    return jsonResponse({ success: true });
  };

  // Pré-popula localStorage para evitar qualquer flash de redirecionamento de sessão
  try {
    localStorage.setItem('user_data', JSON.stringify(demoUser));
  } catch (_) {}
})();
