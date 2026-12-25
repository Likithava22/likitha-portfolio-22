(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canAnimate = !!window.gsap && !!window.ScrollTrigger && !reduce;

  /* ---- Contact form ----
     To receive messages without opening the visitor's mail app, create a free form
     at formspree.io (or similar) and paste its URL here, e.g. 'https://formspree.io/f/abcd1234'.
     While empty, the form falls back to opening a pre-filled email to EMAIL. */
  const FORM_ENDPOINT = '';
  const EMAIL = 'likitha3014@gmail.com';

  $('#year').textContent = new Date().getFullYear();

  /* ---- Split text into letters (*word* = accent font) ---- */
  $$('[data-split],[data-hero-split]').forEach(el => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text.replace(/\*/g, ''));
    el.innerHTML = text.split(' ').map(w => {
      const word = w.replace(/\*/g, '');
      return `<span class="w${w.startsWith('*') ? ' acc' : ''}" aria-hidden="true">${[...word].map(ch => `<span class="c"><i>${ch}</i></span>`).join('')}</span>`;
    }).join(' ');
  });

  /* ---- Theme toggle ---- */
  const root = document.documentElement, tbtn = $('#theme');
  const paintTheme = () => { const light = root.dataset.theme === 'light'; tbtn.textContent = light ? 'Dark mode' : 'Light mode'; tbtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme'); };
  tbtn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('liki-theme', root.dataset.theme); } catch (e) {} paintTheme(); });
  paintTheme();

  /* ---- Auto-scrolling project strip: duplicate cards for a seamless loop ---- */
  $$('.strip-track').forEach(t => [...t.children].forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; t.appendChild(k); }));

  /* ---- Talking avatar ---- */
  const INTRO = "Hi! I'm Liki, a B.Tech Information Technology student at Vivekananda College of Engineering. I love full-stack development, web technologies and creative problem solving. I built SkillBridge Nexus with my team and won Second Prize at the Auravex Hackathon. Scroll down to see my work!";
  const bubble = $('#bubble'), card = $('.avatar-card'); let typer;
  const typeIntro = () => {
    clearInterval(typer); if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (reduce) { bubble.textContent = INTRO; return; }
    bubble.textContent = ''; card.classList.add('talking'); let i = 0;
    typer = setInterval(() => { bubble.textContent = INTRO.slice(0, ++i); if (i >= INTRO.length) { clearInterval(typer); card.classList.remove('talking'); } }, 38);
  };
  /* Woman's voice: prefer female English voices (en-IN first), higher pitch; user can switch */
  const MALE = /\b(david|mark|ravi|james|george|guy|daniel|fred|ryan|brian|prabhat|rishi|male)\b/i;
  const FEM = /zira|heera|neerja|aria|jenny|sonia|samantha|susan|hazel|libby|ava|victoria|karen|tessa|moira|fiona|veena|female|google us english|google uk english female/i;
  const vsel = $('#voice'); let voiceList = [], chosen = null;
  const loadVoices = () => {
    if (!('speechSynthesis' in window)) return;
    const en = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); if (!en.length) return;
    voiceList = en.filter(v => !MALE.test(v.name)); if (!voiceList.length) voiceList = en;
    const best = voiceList.find(v => /en-IN/i.test(v.lang) && FEM.test(v.name)) || voiceList.find(v => FEM.test(v.name)) || voiceList.find(v => /en-IN/i.test(v.lang)) || voiceList[0];
    chosen = chosen && voiceList.includes(chosen) ? chosen : best;
    vsel.innerHTML = voiceList.map((v, i) => `<option value="${i}"${v === chosen ? ' selected' : ''}>${v.name.replace(/Microsoft |Google /, '').slice(0, 24)}</option>`).join('');
    vsel.hidden = voiceList.length < 2;
  };
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.addEventListener('voiceschanged', loadVoices); }
  vsel.addEventListener('change', () => { chosen = voiceList[+vsel.value]; speakIntro(); });
  function speakIntro() {
    if (!('speechSynthesis' in window)) { bubble.textContent = INTRO; return; }
    clearInterval(typer); speechSynthesis.cancel(); bubble.textContent = INTRO; loadVoices();
    const u = new SpeechSynthesisUtterance(INTRO);
    u.voice = chosen; u.lang = chosen ? chosen.lang : 'en-IN'; u.pitch = 1.25; u.rate = .95;
    u.onstart = () => card.classList.add('talking'); u.onend = u.onerror = () => card.classList.remove('talking');
    speechSynthesis.speak(u);
  }
  $('#hear').addEventListener('click', speakIntro); $('#replay').addEventListener('click', typeIntro);

  /* ---- UX extras: scroll progress, back-to-top, toast, skill filter, copy email, touch pop, spotlight ---- */
  const prog = $('#progress'), totop = $('#totop'), toastEl = $('#toast'); let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); };
  const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; totop.classList.toggle('show', scrollY > 700); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $$('.tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.skill-list li').forEach(li => li.classList.toggle('dim', b.dataset.tab !== 'all' && $('button', li).dataset.cat !== b.dataset.tab));
  }));
  $('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); toast('Email copied'); }
    catch (e) { const t = document.createElement('textarea'); t.value = EMAIL; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); toast('Email copied'); } catch (_) { toast(EMAIL); } t.remove(); }
  });
  const POP = '.lead,.interests li,.info>p,.stats div,.contact-links li,.cert figcaption,.prize-sub,.prize-note,.bubble,.foot p';
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; const t = e.target.closest(POP); if (!t) return; t.classList.add('is-touched'); setTimeout(() => t.classList.remove('is-touched'), 900); });
  addEventListener('pointermove', e => { root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px'); }, { passive: true });

  /* ---- Count-up stats ---- */
  const initCounters = () => $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now();
    (function f(t) { const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
  });
  let introStarted = false;
  const startIntro = () => { if (introStarted) return; introStarted = true; typeIntro(); initCounters(); };

  /* ---- Navigation (works with or without GSAP) ---- */
  const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', () => setMenu(false)));

  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('hide', y > lastY && y > 300 && !menu.classList.contains('open'));
    lastY = y;
  }, { passive: true });

  const links = $$('.links a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---- Contact form ---- */
  const form = $('#form'), status = $('#status'), send = $('#send');
  form.addEventListener('submit', async e => {
    e.preventDefault(); status.className = '';
    const data = Object.fromEntries(new FormData(form)); if (data._gotcha) return;
    const bad = [...form.elements].find(f => f.name && f.name !== '_gotcha' && !f.checkValidity());
    if (bad) { bad.focus(); status.textContent = bad.type === 'email' ? 'Please enter a valid email address.' : `Please fill in the ${bad.name} field.`; status.className = 'err'; return; }
    send.disabled = true; send.textContent = 'Sending…'; status.textContent = '';
    try {
      if (!FORM_ENDPOINT) {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
        status.textContent = 'Opening your email app with the message ready to send.';
      } else {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw 0;
        form.reset(); status.textContent = 'Message sent. Thank you, I will reply soon.'; status.className = 'ok'; toast('Message sent');
      }
    } catch { status.textContent = 'Could not send. Please email ' + EMAIL + ' directly.'; status.className = 'err'; }
    finally { send.disabled = false; send.textContent = 'Send message'; }
  });

  /* ---- Resume: warn if the PDF has not been added yet ---- */
  let resumeMissing = false;
  fetch('assets/Likitha_Resume.pdf', { method: 'HEAD' }).then(r => { resumeMissing = !r.ok; }).catch(() => {});
  $$('[data-resume]').forEach(a => a.addEventListener('click', e => { if (resumeMissing) { e.preventDefault(); toast('Resume is not uploaded yet'); } }));

  /* ---- 3D tilt (fine pointers only) ---- */
  const bindTilt = els => { if (reduce || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    els.forEach(el => {
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-3px)`; });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    }); };
  bindTilt($$('.skill-card,.tl-card'));


  /* ---- Project videos: play only while visible (poster only with reduced motion) ---- */
  $$('video[data-autoplay]').forEach(v => {
    if (reduce) { v.controls = true; return; }
    new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause(), { threshold: .35 }).observe(v);
  });

  /* ---- Everything below needs GSAP and motion allowed ---- */
  if (!canAnimate) { startIntro(); $('#loader').style.display = 'none'; $('#ringDraw').style.strokeDashoffset = 0; return; }

  gsap.registerPlugin(ScrollTrigger);
  const chars = el => $$('.c i', el);

  // initial hidden states
  gsap.set('[data-split] .c i,[data-hero-split] .c i', { yPercent: 115 });
  gsap.set('[data-fade]', { autoAlpha: 0, y: 32 });
  gsap.set('.reveal-img', { clipPath: 'inset(100% 0 0 0)' });
  gsap.set('.reveal-img .inner', { scale: 1.25 });
  gsap.set('.nav', { autoAlpha: 0, y: -20 });
  gsap.set('.avatar-card', { autoAlpha: 0, y: 40 });
  document.body.style.overflow = 'hidden';
  let loaded = false;

  // loader -> hero intro
  const count = { v: 0 }, countEl = $('#count'), bar = $('#bar');
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  intro
    .to(count, { v: 100, duration: 2.1, ease: 'power2.inOut', onUpdate() { countEl.textContent = Math.round(count.v); bar.style.transform = `scaleX(${count.v / 100})`; } })
    .to('.loader-mark,.loader-name,.loader-tag,.loader-count,.loader-bar', { autoAlpha: 0, y: -20, duration: .5, stagger: .05 })
    .to('#loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '-=.1')
    .add(() => { loaded = true; document.body.style.overflow = ''; $('#loader').style.display = 'none'; })
    .to('.hello .c i', { yPercent: 0, duration: 1, stagger: .03 }, '-=.5')
    .to('.name .c i', { yPercent: 0, duration: 1.4, stagger: .1, ease: 'expo.out' }, '-=.8')
    .to('.role .c i', { yPercent: 0, duration: .9, stagger: .018 }, '-=1')
    .to('.hero [data-fade]', { autoAlpha: 1, y: 0, duration: 1, stagger: .15 }, '-=.7')
    .to('.avatar-card', { autoAlpha: 1, y: 0, duration: 1.2 }, '-=1')
    .add(startIntro, '-=.4')
    .to('.nav', { autoAlpha: 1, y: 0, duration: .9, clearProps: 'transform' }, '-=1.4');

  // safety net: if the intro ever stalls, show the page anyway
  setTimeout(() => {
    if (loaded) return;
    $('#loader').style.display = 'none'; document.body.style.overflow = '';
    gsap.set('[data-split] .c i,[data-hero-split] .c i', { yPercent: 0 });
    gsap.set('[data-fade],.nav,.avatar-card', { autoAlpha: 1, y: 0, clearProps: 'transform' }); startIntro();
    gsap.set('.reveal-img', { clipPath: 'none' }); gsap.set('.reveal-img .inner', { scale: 1 });
  }, 8000);

  // scroll-triggered headings
  $$('[data-split]:not(.hello)').forEach(el => {
    gsap.to(chars(el), { yPercent: 0, duration: 1.1, stagger: .03, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // fades (hero ones are handled by intro)
  $$('[data-fade]:not(.hero [data-fade])').forEach(el => {
    gsap.to(el, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  gsap.fromTo('.tl-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 75%', scrub: .5 } });

  // image reveals
  $$('.reveal-img').forEach(el => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut' })
      .to($$('.inner', el), { scale: 1, duration: 1.6, ease: 'power3.out' }, 0);
  });

  // project cards: subtle parallax on screenshot
  $$('.project .shot').forEach(el => gsap.to(el, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, scrub: .6 } }));

  // award ring draws in, then eases
  gsap.to('#ringDraw', { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.award', start: 'top 60%' } });

  // hero depth on scroll + mouse parallax for blobs
  gsap.to('.hero-inner', { yPercent: -10, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  const blobs = $$('.blob');
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    blobs.forEach((b, i) => gsap.to(b, { x: x * (30 + i * 25), y: y * (30 + i * 25), duration: 2, ease: 'power3.out', overwrite: 'auto' }));
  });

  /* ---- Custom cursor + magnetic buttons (desktop pointers only) ---- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.body.classList.add('has-cursor');
    const dot = $('#dot'), ring = $('#ring'), label = $('span', ring);
    const dx = gsap.quickTo(dot, 'x', { duration: .1 }), dy = gsap.quickTo(dot, 'y', { duration: .1 });
    const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
    addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    $$('[data-cursor]').forEach(el => {
      const mode = el.dataset.cursor === 'view' ? 'view' : 'hover';
      el.addEventListener('pointerenter', () => { ring.classList.add(mode); if (mode === 'view') label.textContent = 'View'; });
      el.addEventListener('pointerleave', () => ring.classList.remove('hover', 'view'));
    });
    $$('[data-cursor-hide]').forEach(el => {
      el.addEventListener('pointerenter', () => { dot.classList.add('off'); ring.classList.add('off'); });
      el.addEventListener('pointerleave', () => { dot.classList.remove('off'); ring.classList.remove('off'); });
    });
    $$('[data-magnet]').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3' }), my = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .3); my((e.clientY - r.top - r.height / 2) * .3); });
      el.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  }
})();
