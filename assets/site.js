/* Prandium Ede — site.js (geen afhankelijkheden) */
(() => {
  const doc = document.documentElement;
  doc.dataset.ready = '1';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---- Instellingen ----
     formEmail: hier komen alle aanvragen en berichten binnen (via formsubmit.co).
     De allereerste inzending stuurt een activatiemail naar dit adres; klik daarin op 'Activate Form'. */
  const CONFIG = { formEmail: 'info@prandiumede.nl' };
  const PHONE = '0318 256 104', TEL = 'tel:0318256104';

  /* ---- Openingstijden ----
     Minuten na middernacht (600 = 10:00). 0 = zondag, 1 = maandag … 6 = zaterdag. [] = gesloten.
     Pas bij een wijziging ook de vaste tekst in de voettekst van elke pagina aan. */
  const H = {0: [[600, 1200]], 1: [[600, 1200]], 2: [], 3: [[600, 1200]], 4: [[600, 1200]], 5: [[600, 765], [810, 1200]], 6: [[600, 1200]]};
  const DAY = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];

  /* ---- Oude links (#menukaart enz.) van de vorige site doorsturen ---- */
  if (doc.dataset.page === 'home' && location.hash) {
    const h = location.hash.slice(1);
    const map = {menukaart: '/menukaart/', catering: '/catering/', offerte: '/catering/#offerte', contact: '/contact/', tijden: '/contact/#tijden', vraag: '/contact/#vraag', privacy: '/privacy/'};
    const to = map[h] || (h.startsWith('mk-') ? '/menukaart/#' + h.slice(3) : null);
    if (to) { location.replace(to); return; }
  }

  /* ---- Koptekst: verbergt bij naar beneden scrollen, komt terug bij omhoog ---- */
  const hdr = $('.hdr'), qbar = $('.qbar');
  let lastY = scrollY, ticking = false;
  const setOffset = hidden => doc.style.setProperty('--hdr-offset', hidden ? '0px' : 'var(--hdr)');
  const onScroll = () => {
    ticking = false;
    const y = Math.max(0, scrollY), dy = y - lastY;
    if (Math.abs(dy) < 6) return;
    const hide = dy > 0 && y > 280 && !document.body.classList.contains('locked');
    hdr.classList.toggle('hide', hide);
    setOffset(hide);
    lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
  hdr.addEventListener('focusin', () => { hdr.classList.remove('hide'); setOffset(false); });

  /* ---- Menu op de telefoon ---- */
  const mBtn = $('.menu-btn'), sheet = $('#sheet');
  if (mBtn && sheet) {
    const set = open => {
      mBtn.setAttribute('aria-expanded', open);
      mBtn.querySelector('span').textContent = open ? 'Sluiten' : 'Menu';
      sheet.classList.toggle('open', open);
      sheet.inert = !open;
      document.body.classList.toggle('locked', open);
      if (open) { hdr.classList.remove('hide'); setOffset(false); }
    };
    sheet.inert = true;
    mBtn.addEventListener('click', () => set(mBtn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) { set(false); mBtn.focus(); } });
    sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  /* ---- Formuliervelden: snelle-actiebalk wegschuiven tijdens typen ---- */
  if (qbar) {
    const isField = el => el && el.matches && el.matches('input, textarea, select');
    document.addEventListener('focusin', e => { if (isField(e.target)) qbar.classList.add('hide'); });
    document.addEventListener('focusout', e => { if (isField(e.target)) qbar.classList.remove('hide'); });
  }

  /* ---- Hero: één georkestreerd moment ---- */
  const hero = $('.hero');
  if (hero) {
    let w = 0;
    $$('.triad .ln', hero).forEach(ln => [...ln.children].forEach(el => { if (el.matches('.w, .pill')) el.style.setProperty('--d', (0.1 + w++ * 0.11).toFixed(2) + 's'); }));
    $$('.strip .frame, .hero-foot .actions, .hero-foot .hero-today', hero).forEach((el, i) => el.style.setProperty('--d', (0.55 + i * 0.1).toFixed(2) + 's'));
    const go = () => hero.classList.add('go');
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise(r => setTimeout(r, 700))]).then(() => requestAnimationFrame(go));
  }

  /* ---- Scroll-reveals (alleen foto's en een paar blokken) ---- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), {rootMargin: '0px 0px -8% 0px', threshold: 0.05}) : null;
  $$('.rv, .rv-img').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  /* vangnet: na 4 s alles tonen, ook als een observer niet afgaat */
  setTimeout(() => $$('.rv, .rv-img').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('in'); }), 4000);

  /* ---- Openingstijden: live status ---- */
  const hm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const amsNow = () => {
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Amsterdam', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value]));
      return {d: {Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6}[p.weekday], m: +p.hour * 60 + +p.minute};
    } catch (e) { const n = new Date(); return {d: n.getDay(), m: n.getHours() * 60 + n.getMinutes()}; }
  };
  const updateHours = () => {
    const {d, m} = amsNow();
    const slot = H[d].find(([a, b]) => m >= a && m < b);
    let open = !!slot, state, when = '';
    if (slot) {
      state = 'Nu open'; when = 'tot ' + hm(slot[1]);
      const next = H[d].find(([a]) => a >= slot[1]);
      if (!next && slot[1] - m <= 30) when = 'nog tot ' + hm(slot[1]);
    } else {
      state = 'Nu gesloten';
      const later = H[d].find(([a]) => a > m);
      if (later) when = 'weer open om ' + hm(later[0]);
      else for (let i = 1; i <= 7; i++) {
        const nd = (d + i) % 7;
        if (H[nd].length) { when = 'open ' + (i === 1 ? 'morgen' : DAY[nd]) + ' om ' + hm(H[nd][0][0]); break; }
      }
    }
    $$('[data-status]').forEach(el => {
      el.classList.toggle('open', open); el.classList.toggle('closed', !open);
      const s = $('[data-state]', el), w = $('[data-when]', el);
      if (s) s.textContent = state;
      if (w) w.textContent = when;
    });
    $$('[data-week] li[data-d]').forEach(li => li.classList.toggle('today', +li.dataset.d === d));
  };
  if ($('[data-status], [data-week]')) { updateHours(); setInterval(updateHours, 60000); }

  /* ---- Menukaart: actieve rubriek volgen + printen ---- */
  const secs = $$('.mk-sec');
  if (secs.length) {
    const links = $$('.mk-nav a, .chips a');
    const chipBar = $('.chips ol');
    let current = '';
    const mark = id => {
      if (id === current) return; current = id;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        if (on && chipBar && chipBar.contains(a)) chipBar.scrollTo({left: a.offsetLeft - (chipBar.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth'});
      });
    };
    let t2 = false;
    const spy = () => {
      t2 = false;
      const line = innerHeight * 0.3;
      let id = secs[0].id;
      for (const s of secs) if (s.getBoundingClientRect().top < line) id = s.id;
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) id = secs[secs.length - 1].id;
      mark(id);
    };
    addEventListener('scroll', () => { if (!t2) { t2 = true; requestAnimationFrame(spy); } }, {passive: true});
    spy();
    const pr = $('#print');
    if (pr) pr.addEventListener('click', () => { $$('.rv, .rv-img').forEach(el => el.classList.add('in')); print(); });
  }

  /* ---- Kaart: pas laden na een klik (geen Google-cookies vooraf) ---- */
  const mapBtn = $('#loadMap');
  if (mapBtn) mapBtn.addEventListener('click', () => {
    const box = $('#map');
    const f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Lunchroom%20Prandium%20Ede%2C%20Bellestein%2099%2C%206714%20DP%20Ede&z=16&output=embed';
    f.title = 'Kaart: Prandium, Bellestein 99 in Ede';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    box.innerHTML = ''; box.appendChild(f);
  });

  /* ---- Formulieren ---- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  const now = new Date();
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  $$('input[type=date]').forEach(i => { i.min = today; });

  const fContact = $('#fContact');
  if (fContact) {
    const resv = $('#resv');
    const subjects = {Vraag: 'Vraag via de website', Reservering: 'Reservering via de website', Catering: 'Cateringvraag via de website'};
    const setTopic = () => {
      const v = $('input[name="Onderwerp"]:checked', fContact).value;
      const isRes = v === 'Reservering';
      resv.hidden = !isRes;
      $$('input', resv).forEach(i => { i.disabled = !isRes; i.required = isRes; });
      $('#catHint').hidden = v !== 'Catering';
      $('#k-bericht').required = !isRes;
      $('#k-bericht-l').textContent = isRes ? 'Opmerking (optioneel)' : 'Bericht';
      fContact.dataset.subject = subjects[v];
      $('.send', fContact).textContent = isRes ? 'Reservering aanvragen' : 'Bericht versturen';
    };
    $$('input[name="Onderwerp"]', fContact).forEach(r => r.addEventListener('change', setTopic));
    fContact.addEventListener('reset', () => setTimeout(setTopic));
    setTopic();
  }
  /* catering: gekozen schaal alvast invullen */
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => {
    const t = $('#c-wens');
    if (t && !t.value.trim()) t.value = a.dataset.pick + ': ';
  }));

  const ok = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M15 24.5l6 6 12-13"/></svg>';
  const warn = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M24 14v13M24 32v1.5"/></svg>';
  const panel = (form, html) => {
    const box = document.createElement('div');
    box.className = 'done'; box.setAttribute('role', 'status'); box.tabIndex = -1; box.innerHTML = html;
    form.hidden = true; form.after(box);
    box.focus({preventScroll: true});
    box.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'center'});
    const again = $('[data-again]', box);
    if (again) again.addEventListener('click', () => { box.remove(); form.hidden = false; });
  };
  $$('form.form').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; /* spamfilter: dit verborgen veld vullen alleen robots in */
    delete data._honey;
    const name = (data['Naam'] || '').trim().split(' ')[0];
    const kind = form.id === 'fCatering' ? 'aanvraag' : (data['Onderwerp'] === 'Reservering' ? 'reservering' : 'bericht');
    const btn = $('.send', form), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Bezig met versturen…';
    let sent = false;
    try {
      const payload = {...data, _subject: form.dataset.subject, _template: 'table', _captcha: 'false'};
      const c = data['Telefoon of e-mail'] || '';
      if (c.includes('@')) payload._replyto = c.trim();
      const res = await fetch('https://formsubmit.co/ajax/' + CONFIG.formEmail, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(payload)});
      const out = await res.json().catch(() => ({}));
      sent = res.ok && String(out.success) === 'true';
    } catch (err) { sent = false; }
    btn.disabled = false; btn.textContent = label;
    if (sent) {
      form.reset();
      panel(form, `${ok}<h3>Bedankt${name ? ', ' + esc(name) : ''}.</h3><p>Je ${kind} is verstuurd. We nemen zo snel mogelijk contact met je op.</p><button class="btn ghost" type="button" data-again style="justify-self:start;margin-top:8px">Nog een bericht sturen</button>`);
    } else {
      panel(form, `${warn}<h3>Je ${kind} is niet verstuurd</h3><p>Het online versturen lukte niet. Bel ons op ${PHONE}, dan regelen we het meteen.</p><div class="actions" style="margin-top:8px"><a class="btn" href="${TEL}">Bel ${PHONE}</a><button class="btn ghost" type="button" data-again>Terug naar het formulier</button></div>`);
    }
  }));

  const yr = $('#yr'); if (yr) yr.textContent = now.getFullYear();
})();
