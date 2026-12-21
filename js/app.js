/* =========================================================================
   APP.JS — logica site-ului „2 ani cu tine, zgribulit”
   Cronometru live, particule, scrisoare, player, timeline, galerie, motive.
   Conținutul (texte, poze, melodie) se editează din js/config.js.
   ========================================================================= */
(() => {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = (n) => String(n).padStart(2, '0');

  /* =======================================================================
     0. Utilitare
     ======================================================================= */
  let toastTimer = null;
  function showToast(message) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = message;
    t.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => t.classList.remove('is-visible'), 3800);
  }

  function setText(sel, value) {
    const el = $(sel);
    if (el && value != null) el.textContent = value;
  }

  /* =======================================================================
     1. Conținut din config.js
     ======================================================================= */
  function initContent() {
    const hero = cfg.hero || {};
    setText('#heroKicker', hero.kicker);
    setText('#heroTitleTop', hero.titleTop);
    setText('#heroTitleAccent', hero.titleAccent);
    if (hero.subtitle != null) { const el = $('#heroSubtitle'); if (el) el.innerHTML = hero.subtitle; }
    setText('#heroCtaPrimary', hero.ctaPrimary);
    setText('#heroCtaSecondary', hero.ctaSecondary);

    const letter = cfg.letter || {};
    setText('#envelopeLabel', letter.envelopeLabel);
    const hint = $('#envelopeHint');
    if (hint && letter.envelopeHint) hint.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-envelope"/></svg>' + letter.envelopeHint;
    setText('#letterDate', letter.date);
    const body = $('#letterBody');
    if (body && Array.isArray(letter.paragraphs)) {
      body.innerHTML = letter.paragraphs
        .map((p, i) => `<p style="--i:${i}">${p}</p>`)
        .join('');
    }
    setText('#letterSign', letter.signature);
    setText('#letterSignName', letter.signName);

    const song = cfg.song || {};
    setText('#trackTitle', song.title);
    setText('#trackArtist', [song.artist, song.album].filter(Boolean).join(' · '));
    setText('#songQuote', song.quote);
    setText('#progressDuration', song.durationLabel || '0:00');
    const setLink = (sel, url) => { const el = $(sel); if (el && url) el.href = url; };
    setLink('#linkSpotify', song.spotifyUrl);
    setLink('#linkYoutube', song.youtubeUrl);
    setLink('#linkStandTall', song.standTallUrl);

    const songText = $('#songText');
    if (songText && Array.isArray(song.paragraphs)) {
      songText.innerHTML = song.paragraphs
        .map((p, i) => `<p class="reveal" style="--d:${(0.06 * i).toFixed(2)}s">${p}</p>`)
        .join('');
    }
    const tracks = $('#songTracks');
    if (tracks && Array.isArray(song.tracks)) {
      tracks.innerHTML = song.tracks
        .map((t, i) => `<li class="reveal" style="--d:${(0.08 * i).toFixed(2)}s"><span class="track-num">${pad2(i + 1)}</span><div><strong>${t.title}</strong><span>${t.note || ''}</span></div></li>`)
        .join('');
    }

    const cozy = cfg.cozy || {};
    setText('#cozySub', cozy.subtitle);
    const cozyGrid = $('#cozyGrid');
    if (cozyGrid && Array.isArray(cozy.items)) {
      const ICONS = ['tree', 'mug', 'star', 'gift', 'ghost', 'snowflake', 'heart'];
      cozyGrid.innerHTML = cozy.items.map((item, i) => {
        const icon = ICONS.includes(item.icon) ? item.icon : 'star';
        return `<article class="cozy-card glass reveal" style="--d:${((i % 4) * 0.08).toFixed(2)}s">
          <span class="cozy-card__icon" aria-hidden="true"><svg class="icon"><use href="#i-${icon}"/></svg></span>
          <span class="cozy-card__num">${pad2(i + 1)}</span>
          <h3>${item.title || ''}</h3>
          <p>${item.text || ''}</p>
        </article>`;
      }).join('');
    }

    const reasons = cfg.reasons || {};
    setText('#reasonsIntro', reasons.intro);
    const dbd = reasons.dbd || {};
    setText('#dbdBadge', dbd.badge);
    setText('#dbdText', dbd.text);
    setText('#dbdSmall', dbd.small);

    const footer = cfg.footer || {};
    setText('#footerScript', footer.script);
    if (footer.line) $('#footerLine').innerHTML = footer.line.replace('∞', '<span class="footer__inf">∞</span>');
    setText('#footerNote', footer.note);
  }

  /* =======================================================================
     2. Cronometru live + badge countdown
     ======================================================================= */
  function initCounter() {
    const counter = $('#counter');
    if (!counter) return;
    const couple = cfg.couple || {};
    const start = Array.isArray(couple.startDate) ? couple.startDate : [2024, 12, 25, 0, 0, 0];
    const annivArr = Array.isArray(couple.anniversaryDate) ? couple.anniversaryDate : [2026, 12, 25, 0, 0, 0];
    const anniv = new Date(annivArr[0], (annivArr[1] || 1) - 1, annivArr[2] || 1, annivArr[3] || 0, annivArr[4] || 0, annivArr[5] || 0);

    const units = $$('[data-unit]', counter);
    const LABELS = {
      years: ['an', 'ani'],
      months: ['lună', 'luni'],
      days: ['zi', 'zile'],
      hours: ['oră', 'ore'],
      minutes: ['minut', 'minute'],
      seconds: ['secundă', 'secunde']
    };
    const plural = (key, n) => {
      const [one, many] = LABELS[key] || [key, key];
      if (n === 1) return one;
      if (n >= 20) return 'de ' + many;
      return many;
    };

    const badge = $('#annivBadge');
    const annivText = $('#annivText');
    const sy = start[0], sm = (start[1] || 1) - 1, sd = start[2] || 1;
    const sh = start[3] || 0, smin = start[4] || 0, ss = start[5] || 0;
    const startU = Date.UTC(sy, sm, sd, sh, smin, ss);

    function tick() {
      const now = new Date();
      // „Ora de perete” a dispozitivului, tratată în UTC ca să nu apară decalaje de fus orar / ora de vară.
      const nowU = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds());

      let v = { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
      if (nowU >= startU) {
        let years = 0;
        while (years < 200 && Date.UTC(sy + years + 1, sm, sd, sh, smin, ss) <= nowU) years++;
        let months = 0;
        while (months < 11 && Date.UTC(sy + years, sm + months + 1, sd, sh, smin, ss) <= nowU) months++;
        const anchor = Date.UTC(sy + years, sm + months, sd, sh, smin, ss);
        let rem = nowU - anchor;
        const d = Math.floor(rem / 86400000); rem -= d * 86400000;
        const h = Math.floor(rem / 3600000); rem -= h * 3600000;
        const m = Math.floor(rem / 60000); rem -= m * 60000;
        const s = Math.floor(rem / 1000);
        v = { years, months, days: d, hours: h, minutes: m, seconds: s };
      }

      units.forEach((el) => {
        const key = el.dataset.unit;
        const val = v[key] ?? 0;
        const txt = key === 'years' ? String(val) : pad2(val);
        if (el.textContent !== txt) el.textContent = txt;
        const label = el.parentElement ? el.parentElement.querySelector('[data-label]') : null;
        if (label) {
          const word = plural(key, val);
          if (label.textContent !== word) label.textContent = word;
        }
      });

      // Badge discret cu numărătoarea inversă până la 25.12.2026 (dispare după aniversare)
      if (badge && annivText) {
        const diff = anniv.getTime() - now.getTime();
        if (diff > 0) {
          const total = Math.floor(diff / 1000);
          const dd = Math.floor(total / 86400);
          const hh = Math.floor((total % 86400) / 3600);
          const mm = Math.floor((total % 3600) / 60);
          const sc = total % 60;
          badge.hidden = false;
          annivText.innerHTML = 'Până la aniversarea de 2 ani: <strong>' + dd + ' ' + plural('days', dd) + ' · ' + pad2(hh) + ':' + pad2(mm) + ':' + pad2(sc) + '</strong>';
        } else {
          badge.hidden = true;
        }
      }
    }

    tick();
    window.setInterval(tick, 1000);
  }

  /* =======================================================================
     3. Particule de nea / praf stelar (Canvas, performant)
     ======================================================================= */
  function initParticles() {
    const canvas = $('#particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    /* Zăpadă albă-crem + bokeh cald de luminițe de Crăciun */
    const SNOW = ['255,248,238', '255,255,255', '244,215,178', '255,236,208'];
    const BOKEH = ['255,180,92', '255,209,102', '255,107,107', '143,227,168', '255,180,92'];
    let w = 0, h = 0, dpr = 1, particles = [], rafId = null;

    function spawn(initial) {
      const big = Math.random() < 0.17;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -16,
        r: big ? 2 + Math.random() * 2.8 : 0.6 + Math.random() * 1.5,
        vy: big ? 0.08 + Math.random() * 0.12 : 0.16 + Math.random() * 0.4,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.003 + Math.random() * 0.007,
        sway: 0.12 + Math.random() * 0.26,
        alpha: big ? 0.16 + Math.random() * 0.2 : 0.28 + Math.random() * 0.55,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.008 + Math.random() * 0.022,
        color: big ? BOKEH[(Math.random() * BOKEH.length) | 0] : SNOW[(Math.random() * SNOW.length) | 0],
        big
      };
    }

    function build() {
      const count = Math.round(Math.min(95, Math.max(30, (w * h) / 21000)));
      particles = Array.from({ length: count }, () => spawn(true));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduceMotion) drawFrame(false);
    }

    function drawFrame(advance) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (advance) {
          p.y += p.vy;
          p.driftPhase += p.driftSpeed;
          p.x += Math.sin(p.driftPhase) * p.sway;
          p.twinkle += p.twinkleSpeed;
          if (p.y > h + 16) { particles[i] = spawn(false); continue; }
          if (p.x < -16) p.x = w + 16;
          else if (p.x > w + 16) p.x = -16;
        }
        const a = p.alpha * (p.big ? (0.7 + 0.3 * Math.sin(p.twinkle)) : (0.62 + 0.38 * Math.sin(p.twinkle)));
        if (p.big) {
          const rad = p.r * 5.5;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
          g.addColorStop(0, 'rgba(' + p.color + ',' + a.toFixed(3) + ')');
          g.addColorStop(1, 'rgba(' + p.color + ',0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(' + p.color + ',' + a.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop() {
      drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    }, { passive: true });

    resize();
    if (reduceMotion) return;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) { window.cancelAnimationFrame(rafId); rafId = null; }
      } else if (!rafId) {
        loop();
      }
    });
    loop();
  }

  /* =======================================================================
     4. Meniu (mobil) + scroll spy + parallax + reveal
     ======================================================================= */
  function initNav() {
    const toggle = $('#navToggle');
    const links = $('#navLinks');
    if (!toggle || !links) return;

    const close = () => {
      links.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Deschide meniul');
    };
    const open = () => {
      links.classList.add('is-open');
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Închide meniul');
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (links.classList.contains('is-open')) close(); else open();
    });
    links.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    document.addEventListener('click', (e) => {
      if (links.classList.contains('is-open') && !e.target.closest('.nav__inner')) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 860) close(); }, { passive: true });
  }

  function initScrollEffects() {
    /* Reveal la scroll */
    const revealEls = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in-view'));
    } else {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealEls.forEach((el) => io.observe(el));
    }

    /* Nav: umbră la scroll + parallax subtil */
    const nav = $('#nav');
    const parallaxEls = $$('[data-parallax]');
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      if (nav) nav.classList.toggle('is-scrolled', y > 28);
      if (!reduceMotion) {
        const py = Math.min(y, window.innerHeight * 1.25);
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0;
          el.style.transform = 'translate3d(0,' + (py * speed).toFixed(1) + 'px,0)';
        });
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    /* Scroll spy: evidențiază secțiunea activă în meniu */
    if ('IntersectionObserver' in window) {
      const navLinks = $$('#navLinks a');
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((a) => {
            const active = a.getAttribute('href') === id;
            a.classList.toggle('is-active', active);
            if (active) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      $$('main section[id]').forEach((section) => spy.observe(section));
    }
  }

  /* =======================================================================
     5. Scrisoarea interactivă (plicul)
     ======================================================================= */
  function initLetter() {
    const envBtn = $('#envelopeBtn');
    const wrap = $('#letterCard');
    const card = wrap ? $('.letter-card', wrap) : null;
    const closeBtn = $('#letterCloseBtn');
    if (!envBtn || !wrap || !card) return;
    let busy = false;

    envBtn.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      envBtn.classList.add('is-opening');
      envBtn.setAttribute('aria-expanded', 'true');

      const finish = () => {
        envBtn.hidden = true;
        envBtn.classList.remove('is-opening');
        wrap.hidden = false;
        void wrap.offsetWidth;
        wrap.classList.add('is-open');
        busy = false;
        try { card.focus({ preventScroll: true }); } catch (err) { /* opțional */ }
        window.setTimeout(() => {
          wrap.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        }, 60);
      };
      if (reduceMotion) finish(); else window.setTimeout(finish, 640);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        wrap.classList.remove('is-open');
        wrap.hidden = true;
        envBtn.hidden = false;
        envBtn.setAttribute('aria-expanded', 'false');
        try { envBtn.focus({ preventScroll: true }); } catch (err) { /* opțional */ }
        envBtn.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    }
  }

  /* =======================================================================
     6. Playerul muzical (vinil + audio local sau YouTube ascuns)
     ======================================================================= */
  function initPlayer() {
    const song = cfg.song || {};
    const player = $('#player');
    if (!player) return;
    const playBtn = $('#playBtn');
    const noteEl = $('#playerNote');
    const fill = $('#progressFill');
    const curEl = $('#progressCurrent');
    const durEl = $('#progressDuration');
    const idleNote = song.playerNote || 'Apasă play și lasă vinilul să se învârtă.';

    const hasAudio = typeof song.audioSrc === 'string' && song.audioSrc.trim() !== '';
    let playing = false;
    let loading = false;
    let pendingPlay = false;
    let failed = false;
    let clickedOnce = false;

    let audio = null;
    let yt = null;
    let ytReady = false;
    let ytInitPromise = null;
    let ytApiPromise = null;
    let pollId = null;
    let watchdog = null;

    const fmt = (t) => {
      t = Math.max(0, Math.floor(Number(t) || 0));
      return Math.floor(t / 60) + ':' + pad2(t % 60);
    };

    function setNote(text) { if (noteEl) noteEl.textContent = text; }

    function stopPoll() {
      if (pollId) { window.clearInterval(pollId); pollId = null; }
    }
    function startPoll() {
      stopPoll();
      pollId = window.setInterval(() => {
        if (yt && ytReady && typeof yt.getCurrentTime === 'function') {
          const d = typeof yt.getDuration === 'function' ? yt.getDuration() : 0;
          setProgress(yt.getCurrentTime() || 0, d || 0);
        }
      }, 500);
    }

    function setProgress(cur, dur) {
      const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      if (fill) fill.style.width = pct + '%';
      if (curEl) curEl.textContent = fmt(cur);
      if (durEl && dur > 0) durEl.textContent = fmt(dur);
    }
    function resetProgress() {
      if (fill) fill.style.width = '0%';
      if (curEl) curEl.textContent = '0:00';
      if (durEl) durEl.textContent = song.durationLabel || '0:00';
    }

    function clearWatchdog() {
      if (watchdog) { window.clearTimeout(watchdog); watchdog = null; }
    }
    /* Dacă melodia nu pornește în 8 secunde (rețea blocată, embed indisponibil), revenim elegant. */
    function armWatchdog() {
      clearWatchdog();
      watchdog = window.setTimeout(() => {
        watchdog = null;
        if (!playing) {
          try { if (yt && typeof yt.pauseVideo === 'function') yt.pauseVideo(); } catch (err) { /* ignorat */ }
          failPlayer();
        }
      }, 8000);
    }

    function resetYTHost() {
      const old = document.getElementById('ytHost');
      if (old && old.tagName === 'IFRAME' && old.parentNode) {
        const fresh = document.createElement('div');
        fresh.id = 'ytHost';
        fresh.className = 'yt-host';
        fresh.setAttribute('aria-hidden', 'true');
        old.parentNode.replaceChild(fresh, old);
      }
    }

    function setPlaying(on) {
      clearWatchdog();
      playing = on;
      player.classList.toggle('is-playing', on);
      if (playBtn) {
        playBtn.setAttribute('aria-pressed', String(on));
        playBtn.setAttribute('aria-label', on ? 'Pune melodia pe pauză' : 'Redă melodia');
      }
      if (!on) stopPoll();
    }

    function failPlayer() {
      clearWatchdog();
      loading = false;
      pendingPlay = false;
      failed = true;
      ytReady = false;
      yt = null;
      ytInitPromise = null;
      resetYTHost();
      setPlaying(false);
      const msg = 'Melodia nu a putut fi pornită aici. Încearcă butonul YouTube sau Spotify de mai jos.';
      setNote(msg);
      showToast(msg);
      window.setTimeout(() => { failed = false; if (!playing) setNote(idleNote); }, 5000);
    }

    /* Pregătirea din fundal nu are voie să deranjeze vizitatorul cu mesaje. */
    function handlePlayerError() {
      if (!clickedOnce && !pendingPlay) {
        ytReady = false;
        yt = null;
        ytInitPromise = null;
        resetYTHost();
        return;
      }
      failPlayer();
    }

    /* ---------- Modul audio local (dacă ai pus un fișier în config.song.audioSrc) ---------- */
    function setupAudio() {
      audio = new Audio();
      audio.preload = 'metadata';
      audio.src = song.audioSrc;
      audio.addEventListener('play', () => {
        setNote(song.playingNote || 'Acum se aude piesa noastră.');
        setPlaying(true);
      });
      audio.addEventListener('pause', () => { if (!audio.ended) { setPlaying(false); setNote(idleNote); } });
      audio.addEventListener('ended', () => { setPlaying(false); resetProgress(); setNote(idleNote); });
      audio.addEventListener('timeupdate', () => setProgress(audio.currentTime, audio.duration));
      audio.addEventListener('loadedmetadata', () => setProgress(0, audio.duration));
      audio.addEventListener('error', () => {
        if (audio) { try { audio.pause(); } catch (err) { /* ignorat */ } }
        failPlayer();
      });
      try { audio.volume = 0.85; } catch (err) { /* ignorat */ }
    }

    /* ---------- Modul YouTube (fără fișier local) ---------- */
    function loadYT() {
      if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
      if (ytApiPromise) return ytApiPromise;
      ytApiPromise = new Promise((resolve, reject) => {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prev === 'function') { try { prev(); } catch (err) { /* ignorat */ } }
          resolve(window.YT);
        };
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        s.async = true;
        s.onerror = () => reject(new Error('YouTube API nu s-a putut încărca'));
        document.head.appendChild(s);
      });
      return ytApiPromise;
    }

    function ensureYT() {
      if (ytReady && yt) return Promise.resolve(yt);
      if (ytInitPromise) return ytInitPromise;
      if (!song.youtubeId) return Promise.reject(new Error('Lipsește youtubeId în config.js'));
      resetYTHost();

      ytInitPromise = loadYT().then((YT) => new Promise((resolve, reject) => {
        try {
          yt = new YT.Player('ytHost', {
            width: 200,
            height: 120,
            videoId: song.youtubeId,
            playerVars: {
              autoplay: 0, controls: 0, disablekb: 1, fs: 0,
              modestbranding: 1, rel: 0, playsinline: 1,
              loop: 1, playlist: song.youtubeId
            },
            events: {
              onReady: (e) => {
                yt = e.target;
                ytReady = true;
                try { yt.setVolume(80); } catch (err) { /* ignorat */ }
                resolve(yt);
              },
              onStateChange: (e) => {
                const YTState = (window.YT && window.YT.PlayerState) || {};
                const PLAYING = YTState.PLAYING != null ? YTState.PLAYING : 1;
                const PAUSED = YTState.PAUSED != null ? YTState.PAUSED : 2;
                if (e.data === PLAYING) {
                  loading = false;
                  setPlaying(true);
                  setNote(song.playingNote || 'Acum se aude piesa noastră.');
                  startPoll();
                } else if (e.data === PAUSED) {
                  setPlaying(false);
                  setNote(idleNote);
                }
              },
              onError: () => { handlePlayerError(); }
            }
          });
        } catch (err) {
          reject(err);
        }
      })).catch((err) => {
        ytInitPromise = null;
        throw err;
      });
      return ytInitPromise;
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (loading || failed) return;
        clickedOnce = true;

        /* Audio local */
        if (hasAudio) {
          if (!audio) setupAudio();
          if (audio.paused) {
            const p = audio.play();
            if (p && typeof p.catch === 'function') p.catch(() => failPlayer());
          } else {
            audio.pause();
          }
          return;
        }

        /* YouTube */
        if (ytReady && yt) {
          if (playing) {
            try { yt.pauseVideo(); } catch (err) { failPlayer(); }
          } else {
            setNote(song.loadingNote || 'Se încarcă melodia…');
            armWatchdog();
            try { yt.playVideo(); } catch (err) { failPlayer(); }
          }
          return;
        }

        loading = true;
        pendingPlay = true;
        setNote(song.loadingNote || 'Se încarcă melodia…');
        armWatchdog();
        ensureYT().then((p) => {
          if (pendingPlay) {
            pendingPlay = false;
            loading = false;
            try { p.playVideo(); } catch (err) { failPlayer(); }
          }
        }).catch(() => failPlayer());
      });
    }

    /* Prelucrează playerul YouTube în fundal, ca primul click pe play să pornească imediat. */
    if (!hasAudio && song.youtubeId) {
      window.setTimeout(() => { ensureYT().catch(() => { /* încercăm din nou la click */ }); }, 1400);
    }
  }

  /* =======================================================================
     7. Timeline
     ======================================================================= */
  function renderTimeline() {
    const list = $('#timelineList');
    if (!list) return;
    const items = Array.isArray(cfg.timeline) ? cfg.timeline : [];
    list.innerHTML = items.map((item, i) => {
      const side = i % 2 === 0 ? 'tl-item--left' : 'tl-item--right';
      const photo = item.photo
        ? `<figure class="tl-card__photo"><img src="${item.photo}" alt="${item.photoAlt || ''}" loading="lazy" decoding="async"></figure>`
        : '';
      const ghost = item.ghost ? `<span class="tl-card__ghost" aria-hidden="true">${item.ghost}</span>` : '';
      return `<li class="tl-item ${side} reveal" style="--d:${((i % 2) * 0.1).toFixed(2)}s">
        <span class="tl-dot" aria-hidden="true"></span>
        <article class="tl-card glass">
          ${ghost}
          <p class="tl-card__date">${item.date || ''}</p>
          <h3>${item.title || ''}</h3>
          <p>${item.text || ''}</p>
          ${photo}
        </article>
      </li>`;
    }).join('');
  }

  /* =======================================================================
     8. Galerie + lightbox
     ======================================================================= */
  function initGallery() {
    const grid = $('#galleryGrid');
    const dialog = $('#lightbox');
    if (!grid) return;
    const items = Array.isArray(cfg.gallery) ? cfg.gallery : [];
    if (!items.length) return;

    const SIZES = ['big', 'tall', 'wide', 'normal'];
    grid.innerHTML = items.map((item, i) => {
      const size = SIZES.includes(item.size) ? item.size : 'normal';
      return `<div class="g-item g-item--${size} reveal" style="--d:${((i % 4) * 0.07).toFixed(2)}s">
        <button class="g-card" type="button" data-index="${i}" aria-label="Mărește fotografia: ${item.caption || item.alt || 'amintire'}">
          <img src="${item.src}" alt="${item.alt || item.caption || ''}" loading="lazy" decoding="async">
          <span class="g-card__shade" aria-hidden="true"></span>
          <span class="g-card__caption">${item.caption || ''}</span>
          <span class="g-card__plus" aria-hidden="true">+</span>
        </button>
      </div>`;
    }).join('');

    if (!dialog) return;
    const inner = $('#lightboxInner');
    const img = $('#lightboxImg');
    const caption = $('#lightboxCaption');
    const count = $('#lightboxCount');
    const btnClose = $('#lightboxClose');
    const btnPrev = $('#lightboxPrev');
    const btnNext = $('#lightboxNext');
    let current = 0;

    function show(index) {
      current = (index + items.length) % items.length;
      const item = items[current];
      img.src = item.src;
      img.alt = item.alt || item.caption || '';
      caption.textContent = item.caption || '';
      if (count) count.textContent = (current + 1) + ' / ' + items.length;
      const fig = dialog.querySelector('.lightbox__figure');
      if (fig && !reduceMotion) {
        fig.classList.remove('is-switching');
        void fig.offsetWidth;
        fig.classList.add('is-switching');
      }
    }

    function openAt(index) {
      show(index);
      document.documentElement.classList.add('no-scroll');
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
    function close() {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else { dialog.removeAttribute('open'); document.documentElement.classList.remove('no-scroll'); }
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.g-card');
      if (!btn) return;
      openAt(Number(btn.dataset.index) || 0);
    });

    if (btnClose) btnClose.addEventListener('click', close);
    if (btnPrev) btnPrev.addEventListener('click', () => show(current - 1));
    if (btnNext) btnNext.addEventListener('click', () => show(current + 1));

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target === inner) close();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('no-scroll');
    });
    dialog.addEventListener('cancel', () => {
      document.documentElement.classList.remove('no-scroll');
    });
    document.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
  }

  /* =======================================================================
     9. Motive pentru care te iubesc (deck aleatoriu, fără repetiție)
     ======================================================================= */
  function initReasons() {
    const card = $('#reasonCard');
    const textEl = $('#reasonText');
    const indexEl = $('#reasonIndex');
    const countEl = $('#reasonCount');
    const nextBtn = $('#reasonBtn');
    if (!card || !textEl) return;

    const items = (cfg.reasons && Array.isArray(cfg.reasons.items)) ? cfg.reasons.items.filter(Boolean) : [];
    if (!items.length) return;

    let pool = [];
    let last = -1;
    let discovered = 0;

    function shuffled(n) {
      const arr = Array.from({ length: n }, (_, i) => i);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    function draw() {
      if (!pool.length) {
        pool = shuffled(items.length);
        discovered = 0;
        if (pool.length > 1 && pool[pool.length - 1] === last) {
          [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
        }
      }
      const idx = pool.pop();
      last = idx;
      discovered++;
      return idx;
    }

    function paint(idx) {
      textEl.textContent = items[idx];
      if (indexEl) indexEl.textContent = 'Motivul ' + pad2(idx + 1);
      if (countEl) {
        countEl.textContent = discovered >= items.length
          ? 'Ai descoperit toate cele ' + items.length + ' motive. O luăm de la capăt — sunt mereu valabile.'
          : 'Ai descoperit ' + discovered + ' din ' + items.length + ' motive.';
      }
      card.setAttribute('aria-label', 'Motivul ' + (idx + 1) + ': ' + items[idx] + '. Apasă pentru următorul motiv.');
    }

    function next() {
      const idx = draw();
      if (reduceMotion) { paint(idx); return; }
      card.classList.remove('is-in');
      card.classList.add('is-out');
      window.setTimeout(() => {
        card.classList.remove('is-out');
        paint(idx);
        card.classList.add('is-in');
      }, 230);
    }

    card.addEventListener('animationend', () => card.classList.remove('is-in'));
    card.addEventListener('click', next);
    if (nextBtn) nextBtn.addEventListener('click', next);

    paint(draw());
  }

  /* =======================================================================
     Pornire
     ======================================================================= */
  function boot() {
    initContent();
    initLetter();
    initPlayer();
    renderTimeline();
    initGallery();
    initReasons();
    initCounter();
    initNav();
    initParticles();
    initScrollEffects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
