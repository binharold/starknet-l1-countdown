/* ==========================================================================
   STARKNET L1 · HIGHER GROUND CHRONOMETER ENGINE
   Rolling Odometer · Hero Orbital Optics · Quantum Attack Sim · Live Hash Vault
   ========================================================================== */

(() => {
  'use strict';

  // Exact announcement timestamp decoded from X Snowflake ID 2128529650976473282
  const ANNOUNCEMENT_MS = Date.parse('2026-12-03T16:39:49Z');
  const TARGETS = {
    testnet: {
      ms: Date.parse('2027-01-17T16:39:49Z'), // Exactly +45 days from Dec 3, 2026 16:39:49 UTC
      totalDays: 45,
      iso: '2027-01-17T16:39:49Z',
      caption: '45-day public testnet sprint elapsed since Dec 3, 2026',
      kicker: "Estimated Public Testnet Target (+45d from Eli's Post)",
      reached: '45-day public testnet target reached · check official Starknet channels',
    },
    mainnet: {
      ms: Date.parse('2027-03-31T23:59:59Z'), // End of Q1 2027 target window
      totalDays: 118,
      iso: '2027-03-31T23:59:59Z',
      caption: 'Q1 2027 mainnet horizon elapsed since Dec 3, 2026',
      kicker: 'Q1 2027 Mainnet Target Horizon (End of Q1 Window)',
      reached: 'Q1 2027 target horizon reached · check official Starknet channels',
    },
  };

  const RULES = {
    simplicity: {
      title: 'RULE 01 · SIMPLICITY',
      spec: 'L2 EXECUTION → L1 STARK VAULT',
      caption:
        'Execution scales on Starknet L2 while ZK-STARK validity proofs settle onto a lean, formally auditable L1 asset vault secured by STRK.',
      svg: `<svg viewBox="0 0 420 116" fill="none" style="width:100%;height:auto;display:block;">
        <rect x="8" y="14" width="166" height="88" rx="6" stroke="rgba(247,244,236,0.22)" fill="rgba(247,244,236,0.03)"/>
        <text x="24" y="38" fill="#9ca4b0" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.4">STARKNET L2 LAYER</text>
        <text x="24" y="60" fill="#f7f4ec" font-family="Space Grotesk, sans-serif" font-size="13.5" font-weight="600">Apps &amp; Privacy</text>
        <text x="24" y="80" fill="#6f7886" font-family="JetBrains Mono, monospace" font-size="9.5">High throughput · Cairo</text>
        <line x1="174" y1="58" x2="246" y2="58" stroke="#7ae1f5" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="246,54 254,58 246,62" fill="#7ae1f5"/>
        <text x="181" y="48" fill="#7ae1f5" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="0.8">ZK-STARK</text>
        <rect x="256" y="22" width="156" height="72" rx="6" stroke="#e6b85c" stroke-opacity="0.58" fill="rgba(230,184,92,0.07)"/>
        <text x="272" y="45" fill="#e6b85c" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.4">STARKNET L1 VAULT</text>
        <text x="272" y="67" fill="#f7f4ec" font-family="Space Grotesk, sans-serif" font-size="13.5" font-weight="600">Custody &amp; STRK</text>
        <text x="272" y="82" fill="#9ca4b0" font-family="JetBrains Mono, monospace" font-size="9.5">Minimal code · Hash-sig</text>
      </svg>`,
    },
    deliberation: {
      title: 'RULE 02 · DELIBERATION',
      spec: 'USER-CONFIGURED FINALITY DELAY',
      caption:
        'Every holder sets their own finality time-lock. Unauthorized withdrawals stay reversible during your deliberation window before settlement locks.',
      svg: `<svg viewBox="0 0 420 116" fill="none" style="width:100%;height:auto;display:block;">
        <line x1="28" y1="62" x2="392" y2="62" stroke="rgba(247,244,236,0.18)" stroke-width="2"/>
        <line x1="28" y1="62" x2="292" y2="62" stroke="#e6b85c" stroke-width="2.5"/>
        <circle cx="28" cy="62" r="6" fill="#f7f4ec"/>
        <circle cx="160" cy="62" r="6" fill="#e6b85c"/>
        <circle cx="292" cy="62" r="6" fill="#7ae1f5"/>
        <circle cx="392" cy="62" r="6" stroke="rgba(247,244,236,0.4)" fill="#050608" stroke-width="1.5"/>
        <text x="14" y="40" fill="#9ca4b0" font-family="JetBrains Mono, monospace" font-size="9.5">SIGNED</text>
        <text x="116" y="40" fill="#e6b85c" font-family="JetBrains Mono, monospace" font-size="9.5">CANCEL WINDOW</text>
        <text x="268" y="40" fill="#7ae1f5" font-family="JetBrains Mono, monospace" font-size="9.5">FINAL</text>
        <text x="116" y="90" fill="#6f7886" font-family="JetBrains Mono, monospace" font-size="9.5">0h → 72h holder-defined lock</text>
      </svg>`,
    },
    agility: {
      title: 'RULE 03 · AGILITY',
      spec: 'MULTI-SCHEME CRYPTO-AGILITY',
      caption:
        'The base layer verifies multiple signature schemes concurrently. Rotate to newer post-quantum algorithms without disrupting live accounts or ownership.',
      svg: `<svg viewBox="0 0 420 116" fill="none" style="width:100%;height:auto;display:block;">
        <rect x="14" y="20" width="108" height="32" rx="4" stroke="#7ae1f5" stroke-opacity="0.65" fill="rgba(122,225,245,0.08)"/>
        <text x="28" y="40" fill="#7ae1f5" font-family="JetBrains Mono, monospace" font-size="10">HASH-SIG-V1</text>
        <rect x="14" y="64" width="108" height="32" rx="4" stroke="#e6b85c" stroke-opacity="0.55" fill="rgba(230,184,92,0.07)"/>
        <text x="28" y="84" fill="#e6b85c" font-family="JetBrains Mono, monospace" font-size="10">STARK-SIG-V2</text>
        <path d="M122 36 C168 36, 174 58, 224 58" stroke="#7ae1f5" stroke-opacity="0.65" stroke-width="1.3"/>
        <path d="M122 80 C168 80, 174 58, 224 58" stroke="#e6b85c" stroke-opacity="0.65" stroke-width="1.3"/>
        <rect x="226" y="30" width="180" height="56" rx="6" stroke="rgba(247,244,236,0.28)" fill="rgba(247,244,236,0.03)"/>
        <text x="242" y="54" fill="#f7f4ec" font-family="Space Grotesk, sans-serif" font-size="13.5" font-weight="600">Unified Account State</text>
        <text x="242" y="72" fill="#9ca4b0" font-family="JetBrains Mono, monospace" font-size="9.5">Zero-downtime scheme swap</text>
      </svg>`,
    },
    vigilance: {
      title: 'RULE 04 · VIGILANCE',
      spec: 'OPT-IN SECURITY CONSORTIUM ALERTS',
      caption:
        'Subscribe to security research teams you trust. If a cryptographic vulnerability surfaces, their alert automatically extends your pending withdrawal delay.',
      svg: `<svg viewBox="0 0 420 116" fill="none" style="width:100%;height:auto;display:block;">
        <circle cx="64" cy="58" r="34" stroke="#ef5f53" stroke-opacity="0.32" stroke-width="1"/>
        <circle cx="64" cy="58" r="22" stroke="#ef5f53" stroke-opacity="0.55" stroke-width="1.2"/>
        <circle cx="64" cy="58" r="7" fill="#ef5f53"/>
        <line x1="98" y1="58" x2="188" y2="58" stroke="#ef5f53" stroke-width="1.4" stroke-dasharray="4 3"/>
        <rect x="190" y="24" width="216" height="68" rx="6" stroke="rgba(239,95,83,0.45)" fill="rgba(239,95,83,0.07)"/>
        <text x="206" y="48" fill="#ef5f53" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1">ALERT BROADCAST ACTIVE</text>
        <text x="206" y="69" fill="#f7f4ec" font-family="Space Grotesk, sans-serif" font-size="13.5" font-weight="600">Pending Delay Auto-Extended</text>
        <text x="206" y="83" fill="#9ca4b0" font-family="JetBrains Mono, monospace" font-size="9.5">+48h protective buffer engaged</text>
      </svg>`,
    },
  };

  const state = {
    mode: 'testnet',
    tz: 'utc',
    soundOn: false,
    delayHours: 24,
    scheme: 'HASH-SIG-V1',
    vigilanceOn: false,
    lastSec: -1,
    lastRemaining: { d: 0, h: 0, m: 0, s: 0 },
    pointer: { x: 0, y: 0, tx: 0, ty: 0 },
    sim: {
      phase: 'idle', // 'idle' | 'attacking' | 'resolved'
      startMs: 0,
      shards: [],
    },
  };

  const dom = {
    header: document.getElementById('site-header'),
    scrollProgress: document.getElementById('scroll-progress'),
    heroSculptureWrap: document.getElementById('hero-sculpture-wrap'),
    heroCanvas: document.getElementById('hero-orbital-canvas'),
    soundToggle: document.getElementById('sound-toggle'),
    soundLabel: document.getElementById('sound-label'),
    soundWavePath: document.getElementById('sound-wave-path'),
    tabTestnet: document.getElementById('tab-testnet'),
    tabMainnet: document.getElementById('tab-mainnet'),
    tzUtc: document.getElementById('tz-utc'),
    tzLocal: document.getElementById('tz-local'),
    epochTag: document.getElementById('epoch-tag'),
    cdDays: document.getElementById('cd-days'),
    cdHours: document.getElementById('cd-hours'),
    cdMinutes: document.getElementById('cd-minutes'),
    cdSeconds: document.getElementById('cd-seconds'),
    cdMs: document.getElementById('cd-ms'),
    meterCaption: document.getElementById('meter-caption'),
    meterPct: document.getElementById('meter-pct'),
    meterBar: document.getElementById('meter-bar'),
    meterFill: document.getElementById('meter-fill'),
    meterSweep: document.getElementById('meter-sweep'),
    targetKicker: document.getElementById('target-kicker'),
    targetTime: document.getElementById('target-time'),
    btnShareX: document.getElementById('btn-share-x'),
    btnCalendar: document.getElementById('btn-calendar'),
    btnCopy: document.getElementById('btn-copy'),
    simEcdsaCanvas: document.getElementById('sim-ecdsa-canvas'),
    simStarkCanvas: document.getElementById('sim-stark-canvas'),
    statusEcdsa: document.getElementById('status-ecdsa'),
    statusStark: document.getElementById('status-stark'),
    btnRunAttack: document.getElementById('btn-run-attack'),
    btnResetAttack: document.getElementById('btn-reset-attack'),
    ruleButtons: Array.from(document.querySelectorAll('.rule-btn')),
    blueprintTitle: document.getElementById('blueprint-title'),
    blueprintSpec: document.getElementById('blueprint-spec'),
    blueprintDiagram: document.getElementById('blueprint-diagram'),
    blueprintCaption: document.getElementById('blueprint-caption'),
    vaultPayload: document.getElementById('vault-payload'),
    delayButtons: Array.from(document.querySelectorAll('[data-delay]')),
    schemeButtons: Array.from(document.querySelectorAll('[data-scheme]')),
    btnVigilance: document.getElementById('btn-vigilance'),
    vaultLeaf: document.getElementById('vault-leaf'),
    vaultRoot: document.getElementById('vault-root'),
    vaultPolicy: document.getElementById('vault-policy'),
    toast: document.getElementById('toast'),
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ========================================================================
  // WEB AUDIO PRECISION MECHANICAL ESCAPEMENT TICK (Optional, User-Toggled)
  // ========================================================================
  let audioCtx = null;

  function playMechanicalTick() {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(3400, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.018);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2600, now);
      filter.Q.setValueAtTime(3.2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.025);
    } catch (_) {
      // Ignore audio errors if blocked
    }
  }

  // ========================================================================
  // ROLLING 3D ODOMETER DIGITS
  // ========================================================================
  function renderOdometer(container, valueStr, animate) {
    if (!container) return;
    const prevStr = container.dataset.val || '';
    if (prevStr === valueStr) return;
    container.dataset.val = valueStr;

    const chars = valueStr.split('');
    const existingSlots = Array.from(container.children);

    if (existingSlots.length !== chars.length || !animate || reducedMotion.matches) {
      container.innerHTML = chars
        .map(
          (ch) =>
            `<span class="digit-slot"><span class="digit-current">${ch}</span></span>`
        )
        .join('');
      return;
    }

    chars.forEach((ch, idx) => {
      const slot = existingSlots[idx];
      const currentEl = slot.querySelector('.digit-current');
      if (!currentEl || currentEl.textContent === ch) return;

      const oldChar = currentEl.textContent;
      slot.innerHTML =
        `<span class="digit-prev" aria-hidden="true">${oldChar}</span>` +
        `<span class="digit-current is-entering">${ch}</span>`;
    });
  }

  function formatDateTime(ms) {
    const isUtc = state.tz === 'utc';
    const d = new Date(ms);
    const datePart = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: isUtc ? 'UTC' : undefined,
    }).format(d);

    const timePart = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: isUtc ? 'UTC' : undefined,
    }).format(d);

    let zone = 'UTC';
    if (!isUtc) {
      try {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZoneName: 'short',
        }).formatToParts(d);
        const found = parts.find((p) => p.type === 'timeZoneName');
        zone = found ? found.value : 'LOCAL';
      } catch (_) {
        zone = 'LOCAL';
      }
    }
    return `${datePart} · ${timePart} ${zone}`;
  }

  function updateChronometer(nowMs, forceStatic = false) {
    const cfg = TARGETS[state.mode];
    const diffMs = Math.max(0, cfg.ms - nowMs);
    const totalSec = Math.floor(diffMs / 1000);
    const msPart = diffMs % 1000;

    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    const animate = !forceStatic;
    renderOdometer(dom.cdDays, String(days).padStart(2, '0'), animate);
    renderOdometer(dom.cdHours, String(hours).padStart(2, '0'), animate);
    renderOdometer(dom.cdMinutes, String(minutes).padStart(2, '0'), animate);
    renderOdometer(dom.cdSeconds, String(seconds).padStart(2, '0'), animate);

    if (dom.cdMs) {
      dom.cdMs.textContent = `.${String(msPart).padStart(3, '0')}`;
    }

    if (seconds !== state.lastSec) {
      if (state.lastSec !== -1 && diffMs > 0) {
        playMechanicalTick();
      }
      state.lastSec = seconds;
      state.lastRemaining = { d: days, h: hours, m: minutes, s: seconds };

      const span = cfg.ms - ANNOUNCEMENT_MS;
      const ratio = Math.min(1, Math.max(0, (nowMs - ANNOUNCEMENT_MS) / span));
      const pctStr = (ratio * 100).toFixed(3);
      const currentDay = Math.min(
        cfg.totalDays,
        Math.max(1, Math.floor((nowMs - ANNOUNCEMENT_MS) / 86400000) + 1)
      );

      dom.epochTag.textContent = `DAY ${String(currentDay).padStart(2, '0')} / ${cfg.totalDays}`;
      dom.meterCaption.textContent = cfg.caption;
      dom.meterPct.textContent = `${pctStr}%`;
      dom.meterFill.style.width = `${pctStr}%`;
      dom.meterBar.setAttribute('aria-valuenow', pctStr);
      dom.targetKicker.textContent = diffMs > 0 ? cfg.kicker : cfg.reached;
      dom.targetTime.dateTime = cfg.iso;
      dom.targetTime.textContent = formatDateTime(cfg.ms);
    }

    // Smooth sub-second optical sweep along the meter bar
    if (dom.meterSweep && dom.meterBar && !reducedMotion.matches) {
      const trackW = dom.meterBar.clientWidth || 600;
      const sweepRatio = (nowMs % 1000) / 1000;
      dom.meterSweep.style.transform = `translateX(${sweepRatio * (trackW + 72) - 72}px)`;
    }
  }

  // ========================================================================
  // HERO FULL-BLEED 60FPS ORBITAL OPTICS & LIGHT FILAMENTS CANVAS
  // ========================================================================
  let heroCtx = null;
  let heroW = 0;
  let heroH = 0;
  const lightMotes = Array.from({ length: 28 }, (_, i) => ({
    offset: (Math.random() - 0.5) * 44,
    y: Math.random(),
    speed: 0.00018 + Math.random() * 0.00028,
    size: 0.9 + (i % 3) * 0.55,
    alpha: 0.25 + Math.random() * 0.5,
  }));

  function resizeHeroCanvas() {
    if (!dom.heroCanvas) return;
    const rect = dom.heroCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroW = rect.width;
    heroH = rect.height;
    dom.heroCanvas.width = Math.round(heroW * dpr);
    dom.heroCanvas.height = Math.round(heroH * dpr);
    heroCtx = dom.heroCanvas.getContext('2d');
    if (heroCtx) heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawHeroOptics(nowMs) {
    if (!heroCtx || !heroW || !heroH) return;
    const ctx = heroCtx;
    ctx.clearRect(0, 0, heroW, heroH);

    // Smooth pointer parallax easing
    state.pointer.x += (state.pointer.tx - state.pointer.x) * 0.06;
    state.pointer.y += (state.pointer.ty - state.pointer.y) * 0.06;

    if (dom.heroSculptureWrap && !reducedMotion.matches) {
      dom.heroSculptureWrap.style.transform = `translate3d(${state.pointer.x * -14}px, ${state.pointer.y * -10}px, 0)`;
    }

    const cx = heroW * 0.5 + state.pointer.x * 10;
    const cy = heroH * 0.36 + state.pointer.y * 8;
    const baseR = Math.min(heroW * 0.42, heroH * 0.42, 420);

    ctx.save();
    ctx.translate(cx, cy);

    // Outer calibrated horological orbital arc (tilted elliptical perspective matching vault ring)
    const tiltY = 0.44;
    const cfg = TARGETS[state.mode];
    const progress = Math.min(1, Math.max(0.02, (nowMs - ANNOUNCEMENT_MS) / (cfg.ms - ANNOUNCEMENT_MS)));

    // Subtle brushed-gold equatorial ring
    ctx.strokeStyle = 'rgba(230, 184, 92, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, baseR * 1.18, baseR * 1.18 * tiltY, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Precision tick marks around outer elliptical ring
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const major = i % 6 === 0;
      const r1 = baseR * (major ? 1.13 : 1.155);
      const r2 = baseR * 1.18;
      ctx.strokeStyle = major
        ? 'rgba(230, 184, 92, 0.36)'
        : 'rgba(247, 244, 236, 0.11)';
      ctx.lineWidth = major ? 1.2 : 0.8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1 * tiltY);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2 * tiltY);
      ctx.stroke();
    }

    // Glacial cyan orbital progress filament
    const startA = -Math.PI * 0.5;
    const endA = startA + Math.PI * 2 * progress;
    ctx.strokeStyle = 'rgba(122, 225, 245, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, baseR * 1.05, baseR * 1.05 * tiltY, 0, startA, endA);
    ctx.stroke();

    // Live sweeping gold chronometer marker orbiting the ellipse every 60 seconds
    const secAngle = reducedMotion.matches
      ? -Math.PI * 0.25
      : ((nowMs % 60000) / 60000) * Math.PI * 2 - Math.PI * 0.5;
    const mx = Math.cos(secAngle) * baseR * 1.18;
    const my = Math.sin(secAngle) * baseR * 1.18 * tiltY;

    const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 18);
    glow.addColorStop(0, 'rgba(245, 211, 128, 0.95)');
    glow.addColorStop(0.4, 'rgba(230, 184, 92, 0.35)');
    glow.addColorStop(1, 'rgba(230, 184, 92, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mx, my, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff5d6';
    ctx.beginPath();
    ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Gentle rising cryogenic optical motes near the vertical beam axis
    if (!reducedMotion.matches) {
      lightMotes.forEach((m) => {
        m.y -= m.speed * 16;
        if (m.y < 0) m.y = 1;
        const px = m.offset + Math.sin(nowMs * 0.001 + m.offset) * 6;
        const py = (m.y - 0.55) * heroH * 0.62;
        const fade = Math.sin(m.y * Math.PI);
        ctx.fillStyle = `rgba(122, 225, 245, ${m.alpha * fade * 0.65})`;
        ctx.beginPath();
        ctx.arc(px, py, m.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }

  // ========================================================================
  // INTERACTIVE SHOR'S QUANTUM ATTACK SIMULATOR (2 LIVE CANVASES)
  // ========================================================================
  let ecdsaCtx = null;
  let starkCtx = null;
  let simW = 0;
  let simH = 0;

  function resizeSimCanvases() {
    if (!dom.simEcdsaCanvas || !dom.simStarkCanvas) return;
    const rect = dom.simEcdsaCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    simW = rect.width;
    simH = rect.height;

    [dom.simEcdsaCanvas, dom.simStarkCanvas].forEach((c) => {
      c.width = Math.round(simW * dpr);
      c.height = Math.round(simH * dpr);
    });
    ecdsaCtx = dom.simEcdsaCanvas.getContext('2d');
    starkCtx = dom.simStarkCanvas.getContext('2d');
    if (ecdsaCtx) ecdsaCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (starkCtx) starkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initShards() {
    state.sim.shards = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return {
        angle: a,
        speed: 0.7 + Math.random() * 1.4,
        rot: (Math.random() - 0.5) * 0.08,
        len: 10 + Math.random() * 16,
      };
    });
  }

  function triggerQuantumAttack() {
    state.sim.phase = 'attacking';
    state.sim.startMs = performance.now();
    initShards();
    dom.statusEcdsa.className = 'chamber-status';
    dom.statusStark.className = 'chamber-status';
    dom.statusEcdsa.textContent = 'INCOMING QUANTUM PERIOD-FINDING WAVE · ANALYZING PUBLIC KEY...';
    dom.statusStark.textContent = 'INCOMING QUANTUM WAVE · HASH PREIMAGE BARRIER ENGAGED...';
  }

  function resetQuantumAttack() {
    state.sim.phase = 'idle';
    dom.statusEcdsa.className = 'chamber-status';
    dom.statusStark.className = 'chamber-status';
    dom.statusEcdsa.textContent = 'STANDBY · PUBLIC KEY EXPOSED TO QUANTUM PERIOD-FINDING';
    dom.statusStark.textContent = 'STANDBY · 256-BIT HASH-BASED SIGNATURE LATTICE ARMED';
  }

  function drawSimChambers(nowPerf) {
    if (!ecdsaCtx || !starkCtx || !simW || !simH) return;
    const t = nowPerf * 0.001;
    const elapsed = state.sim.phase === 'idle' ? 0 : (nowPerf - state.sim.startMs) / 1000;
    const waveX = state.sim.phase === 'idle' ? -100 : Math.min(simW * 1.25, elapsed * simW * 0.45);
    const impact = state.sim.phase !== 'idle' && waveX >= simW * 0.5;
    const postImpact = impact ? Math.max(0, elapsed - (simW * 0.5) / (simW * 0.45)) : 0;

    // Update text status once wave hits center
    if (state.sim.phase === 'attacking' && postImpact > 0.35) {
      state.sim.phase = 'resolved';
      dom.statusEcdsa.className = 'chamber-status is-compromised';
      dom.statusEcdsa.textContent =
        'COMPROMISED · PRIVATE KEY DERIVED FROM PUBLIC KEY (SHOR BREAK)';
      dom.statusStark.className = 'chamber-status is-defended';
      dom.statusStark.textContent =
        'IMPENETRABLE · HASH PREIMAGE RESISTANCE INTACT (256-BIT PQ SAFE)';
    }

    // ---- LEFT CHAMBER: LEGACY ECDSA ----
    const ctxE = ecdsaCtx;
    ctxE.clearRect(0, 0, simW, simH);
    const cx = simW * 0.5;
    const cy = simH * 0.5;
    const r = Math.min(simW, simH) * 0.31;

    // Quantum wave sweep across left chamber
    if (state.sim.phase !== 'idle' && elapsed < 3.4) {
      const wg = ctxE.createLinearGradient(waveX - 48, 0, waveX + 8, 0);
      wg.addColorStop(0, 'rgba(239, 95, 83, 0)');
      wg.addColorStop(0.85, 'rgba(239, 95, 83, 0.35)');
      wg.addColorStop(1, 'rgba(255, 165, 155, 0.85)');
      ctxE.fillStyle = wg;
      ctxE.fillRect(waveX - 48, 0, 56, simH);
    }

    ctxE.save();
    ctxE.translate(cx, cy);

    if (!impact) {
      // Intact elliptic-curve torus
      for (let i = 0; i < 6; i++) {
        ctxE.strokeStyle = `rgba(247, 244, 236, ${0.14 + i * 0.06})`;
        ctxE.lineWidth = 1.2;
        ctxE.beginPath();
        ctxE.ellipse(0, 0, r, r * (0.36 + i * 0.1), t * 0.5 + i * 0.4, 0, Math.PI * 2);
        ctxE.stroke();
      }
      ctxE.fillStyle = 'rgba(247, 244, 236, 0.8)';
      ctxE.font = '500 10px "JetBrains Mono", monospace';
      ctxE.textAlign = 'center';
      ctxE.fillText('ECDSA KEY', 0, 4);
    } else {
      // Fractured crimson shards radiating outward
      const spread = Math.min(1, postImpact * 0.9);
      state.sim.shards.forEach((sh) => {
        const dist = r * (0.55 + spread * sh.speed * 0.95);
        const sx = Math.cos(sh.angle + postImpact * 0.3) * dist;
        const sy = Math.sin(sh.angle + postImpact * 0.3) * dist * 0.72;
        ctxE.save();
        ctxE.translate(sx, sy);
        ctxE.rotate(sh.angle + postImpact * sh.rot * 35);
        ctxE.strokeStyle = `rgba(239, 95, 83, ${Math.max(0.18, 0.9 - spread * 0.45)})`;
        ctxE.lineWidth = 1.5;
        ctxE.beginPath();
        ctxE.moveTo(-sh.len * 0.5, 0);
        ctxE.lineTo(sh.len * 0.5, 0);
        ctxE.stroke();
        ctxE.restore();
      });

      ctxE.fillStyle = '#ef5f53';
      ctxE.font = '600 11px "JetBrains Mono", monospace';
      ctxE.textAlign = 'center';
      ctxE.fillText('KEY EXTRACTED', 0, -4);
      ctxE.fillStyle = 'rgba(239, 95, 83, 0.78)';
      ctxE.font = '400 9.5px "JetBrains Mono", monospace';
      ctxE.fillText('0x9f4a...d21c [FORGED]', 0, 12);
    }
    ctxE.restore();

    // ---- RIGHT CHAMBER: STARKNET L1 HASH VAULT ----
    const ctxS = starkCtx;
    ctxS.clearRect(0, 0, simW, simH);

    // Incoming wave stops & refracts cleanly at the outer hash lattice boundary
    const shieldX = cx - r * 1.08;
    if (state.sim.phase !== 'idle' && elapsed < 3.4) {
      const clampedX = Math.min(waveX, shieldX);
      const fadeWave = impact ? Math.max(0, 1 - postImpact * 1.1) : 1;
      if (fadeWave > 0.02) {
        const wg = ctxS.createLinearGradient(clampedX - 48, 0, clampedX + 6, 0);
        wg.addColorStop(0, 'rgba(122, 225, 245, 0)');
        wg.addColorStop(0.85, `rgba(122, 225, 245, ${0.32 * fadeWave})`);
        wg.addColorStop(1, `rgba(245, 211, 128, ${0.8 * fadeWave})`);
        ctxS.fillStyle = wg;
        ctxS.fillRect(clampedX - 48, 0, 54, simH);
      }
    }

    ctxS.save();
    ctxS.translate(cx, cy);

    // Impact deflection ripples in cryo-cyan
    if (impact && postImpact < 2.2) {
      for (let k = 0; k < 2; k++) {
        const prog = Math.max(0, Math.min(1, (postImpact - k * 0.28) * 0.85));
        if (prog > 0 && prog < 1) {
          ctxS.strokeStyle = `rgba(122, 225, 245, ${(1 - prog) * 0.75})`;
          ctxS.lineWidth = 1.8;
          ctxS.beginPath();
          ctxS.arc(0, 0, r * (1.02 + prog * 0.55), 0, Math.PI * 2);
          ctxS.stroke();
        }
      }
    }

    // Concentric brushed-gold & cryo-cyan Merkle-STARK octagon fortress
    const rot = reducedMotion.matches ? 0 : t * 0.22;
    [1.05, 0.76].forEach((scale, layerIdx) => {
      ctxS.save();
      ctxS.rotate(layerIdx === 0 ? rot : -rot * 1.3);
      const rad = r * scale;
      ctxS.strokeStyle =
        layerIdx === 0
          ? impact
            ? 'rgba(122, 225, 245, 0.92)'
            : 'rgba(122, 225, 245, 0.55)'
          : 'rgba(230, 184, 92, 0.72)';
      ctxS.lineWidth = layerIdx === 0 ? 1.6 : 1.25;
      ctxS.beginPath();
      for (let i = 0; i <= 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctxS.moveTo(x, y);
        else ctxS.lineTo(x, y);
      }
      ctxS.stroke();

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctxS.fillStyle = layerIdx === 0 ? '#7ae1f5' : '#e6b85c';
        ctxS.beginPath();
        ctxS.arc(Math.cos(a) * rad, Math.sin(a) * rad, 2.5, 0, Math.PI * 2);
        ctxS.fill();
      }
      ctxS.restore();
    });

    // Vault core label
    ctxS.fillStyle = impact ? '#7ae1f5' : '#f5d380';
    ctxS.font = '600 10.5px "JetBrains Mono", monospace';
    ctxS.textAlign = 'center';
    ctxS.fillText(impact ? 'VAULT INTACT' : 'STARK HASH', 0, 4);
    ctxS.restore();
  }

  // ========================================================================
  // LIVE WEB CRYPTO SHA-256 VAULT SANDBOX
  // ========================================================================
  function sha256Fallback(ascii) {
    const rr = (v, a) => (v >>> a) | (v << (32 - a));
    const maxW = Math.pow(2, 32);
    let out = '';
    const w = [];
    const bitLen = ascii.length * 8;
    const h = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    let str = unescape(encodeURIComponent(ascii)) + '\x80';
    while ((str.length % 64) - 56) str += '\x00';
    for (let i = 0; i < str.length; i++) w[i >> 2] |= str.charCodeAt(i) << (((3 - i) % 4) * 8);
    w.push((bitLen / maxW) | 0, bitLen);
    for (let j = 0; j < w.length; ) {
      const chunk = w.slice(j, (j += 16));
      const prev = h.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = chunk[i - 15];
        const w2 = chunk[i - 2];
        const a = h[0];
        const e = h[4];
        const t1 =
          h[7] +
          (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) +
          ((e & h[5]) ^ (~e & h[6])) +
          k[i] +
          (chunk[i] =
            i < 16
              ? chunk[i]
              : (chunk[i - 16] +
                  (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) +
                  chunk[i - 7] +
                  (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) |
                0);
        const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h.unshift((t1 + t2) | 0);
        h[4] = (h[4] + t1) | 0;
        h.pop();
      }
      for (let i = 0; i < 8; i++) h[i] = (h[i] + prev[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j >= 0; j--) {
        const b = (h[i] >> (j * 8)) & 255;
        out += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return out;
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      try {
        const buf = new TextEncoder().encode(text);
        const digest = await window.crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      } catch (_) {
        // fallback below
      }
    }
    return sha256Fallback(text);
  }

  async function updateVaultSandbox() {
    if (!dom.vaultPayload) return;
    const intent = dom.vaultPayload.value.trim() || 'EMPTY_INTENT';
    const effectiveHours = state.delayHours + (state.vigilanceOn ? 48 : 0);

    const leafHex = await sha256Hex(`${state.scheme}::${intent}`);
    const rootHex = await sha256Hex(
      `STARKNET_L1_VAULT::${leafHex}::DELAY_${effectiveHours}H::VIGILANCE_${state.vigilanceOn}`
    );

    dom.vaultLeaf.textContent = `0x${leafHex}`;
    dom.vaultRoot.textContent = `0x${rootHex}`;

    if (state.vigilanceOn) {
      const finalMs = Date.now() + effectiveHours * 3600000;
      dom.vaultPolicy.className = 'telemetry-val telemetry-val--crimson';
      dom.vaultPolicy.textContent = `VIGILANCE OVERRIDE ACTIVE · Delay extended to ${effectiveHours}h (${state.delayHours}h + 48h) · Finalizes ${formatDateTime(finalMs)}`;
    } else if (effectiveHours === 0) {
      dom.vaultPolicy.className = 'telemetry-val telemetry-val--gold';
      dom.vaultPolicy.textContent = `${state.scheme} · Immediate finality (0h delay) · Zero elliptic-curve exposure`;
    } else {
      const finalMs = Date.now() + effectiveHours * 3600000;
      dom.vaultPolicy.className = 'telemetry-val telemetry-val--gold';
      dom.vaultPolicy.textContent = `${state.scheme} · ${effectiveHours}h cancellation guard · Finalizes ${formatDateTime(finalMs)}`;
    }
  }

  function selectRule(ruleKey) {
    const spec = RULES[ruleKey];
    if (!spec) return;
    dom.ruleButtons.forEach((b) =>
      b.setAttribute('aria-selected', String(b.dataset.rule === ruleKey))
    );
    dom.blueprintTitle.textContent = spec.title;
    dom.blueprintSpec.textContent = spec.spec;
    dom.blueprintDiagram.innerHTML = spec.svg;
    dom.blueprintCaption.textContent = spec.caption;
  }

  // ========================================================================
  // UTILITIES (.ICS CALENDAR, SHARE, COPY, TOAST, SPOTLIGHT, SCROLL REVEALS)
  // ========================================================================
  let toastTimer = null;
  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => dom.toast.classList.remove('is-visible'), 2500);
  }

  function downloadIcs() {
    const isTestnet = state.mode === 'testnet';
    const cfg = TARGETS[state.mode];
    const start = new Date(cfg.ms);
    const end = new Date(cfg.ms + 3600000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const summary = isTestnet
      ? 'Starknet L1 Post-Quantum Public Testnet Target (45 Days)'
      : 'Starknet L1 Post-Quantum Mainnet Target (Q1 2027 Horizon)';
    const desc = isTestnet
      ? 'Estimated 45-day public testnet target from Eli Ben-Sasson Dec 3, 2026 announcement. Vision: https://www.starknet.io/L1/ | Post: https://x.com/EliBenSasson/status/2128529650976473282'
      : 'End of Q1 2027 target window for Starknet L1 post-quantum mainnet. Vision: https://www.starknet.io/L1/';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Starknet L1//Post-Quantum Chronometer//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:starknet-l1-${state.mode}-${start.getTime()}@binharold.github.io`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      'URL:https://www.starknet.io/L1/',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isTestnet ? 'starknet-l1-testnet-target.ics' : 'starknet-l1-mainnet-q1-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Calendar reminder (.ics) downloaded');
  }

  function setupScrollEffects() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const onScroll = () => {
      const y = window.scrollY || 0;
      if (dom.header) dom.header.classList.toggle('is-scrolled', y > 24);
      if (dom.scrollProgress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        dom.scrollProgress.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupSpotlights() {
    document.querySelectorAll('.spotlight-surface').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  function bindEvents() {
    // Sound toggle
    dom.soundToggle.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      dom.soundToggle.setAttribute('aria-pressed', String(state.soundOn));
      dom.soundLabel.textContent = state.soundOn ? 'Tick: On' : 'Tick: Off';
      if (dom.soundWavePath) {
        dom.soundWavePath.setAttribute('opacity', state.soundOn ? '1' : '0.35');
      }
      if (state.soundOn) {
        playMechanicalTick();
        showToast('Mechanical chronometer tick enabled');
      }
    });

    // Mode switch
    [dom.tabTestnet, dom.tabMainnet].forEach((tab) => {
      tab.addEventListener('click', () => {
        const next = tab.dataset.mode;
        if (next === state.mode) return;
        state.mode = next;
        state.lastSec = -1;
        dom.tabTestnet.setAttribute('aria-selected', String(next === 'testnet'));
        dom.tabMainnet.setAttribute('aria-selected', String(next === 'mainnet'));
        updateChronometer(Date.now(), true);
      });
    });

    // Timezone switch
    [dom.tzUtc, dom.tzLocal].forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.tz;
        if (next === state.tz) return;
        state.tz = next;
        state.lastSec = -1;
        dom.tzUtc.setAttribute('aria-pressed', String(next === 'utc'));
        dom.tzLocal.setAttribute('aria-pressed', String(next === 'local'));
        updateChronometer(Date.now(), true);
        updateVaultSandbox();
      });
    });

    // Share on X
    dom.btnShareX.addEventListener('click', () => {
      const { d, h } = state.lastRemaining;
      const text =
        state.mode === 'testnet'
          ? `${d}d ${h}h until Starknet L1's 45-day post-quantum public testnet target. Hash-based signatures & ZK-STARKs built to keep assets safe for 100 years. @Starknet @EliBenSasson`
          : `${d}d ${h}h left in the Q1 2027 target horizon for Starknet L1's post-quantum mainnet. @Starknet @EliBenSasson`;
      const url = window.location.href.split('#')[0];
      window.open(
        `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });

    dom.btnCalendar.addEventListener('click', downloadIcs);

    dom.btnCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
      } catch (_) {
        const tmp = document.createElement('input');
        tmp.value = window.location.href;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast('Countdown link copied to clipboard');
    });

    // Quantum attack simulator buttons
    dom.btnRunAttack.addEventListener('click', triggerQuantumAttack);
    dom.btnResetAttack.addEventListener('click', resetQuantumAttack);

    // Four rules selector
    dom.ruleButtons.forEach((btn) => {
      btn.addEventListener('click', () => selectRule(btn.dataset.rule));
    });

    // Live Vault Sandbox controls
    dom.vaultPayload.addEventListener('input', updateVaultSandbox);

    dom.delayButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.delayHours = Number(btn.dataset.delay);
        dom.delayButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        selectRule('deliberation');
        updateVaultSandbox();
      });
    });

    dom.schemeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scheme = btn.dataset.scheme;
        dom.schemeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        selectRule('agility');
        updateVaultSandbox();
      });
    });

    dom.btnVigilance.addEventListener('click', () => {
      state.vigilanceOn = !state.vigilanceOn;
      dom.btnVigilance.setAttribute('aria-pressed', String(state.vigilanceOn));
      dom.btnVigilance.textContent = state.vigilanceOn ? 'Alert: Active' : 'Alert: Off';
      selectRule('vigilance');
      updateVaultSandbox();
    });

    // Hero pointer parallax
    window.addEventListener(
      'pointermove',
      (e) => {
        state.pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        state.pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      resizeHeroCanvas();
      resizeSimCanvases();
    });
  }

  // Master 60fps animation loop
  function frame(nowPerf) {
    const nowMs = Date.now();
    updateChronometer(nowMs, false);
    drawHeroOptics(nowMs);
    drawSimChambers(nowPerf);
    window.requestAnimationFrame(frame);
  }

  // Boot
  resizeHeroCanvas();
  resizeSimCanvases();
  initShards();
  bindEvents();
  setupScrollEffects();
  setupSpotlights();
  selectRule('simplicity');
  updateChronometer(Date.now(), true);
  updateVaultSandbox();
  window.requestAnimationFrame(frame);
})();
