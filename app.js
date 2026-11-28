(() => {
  "use strict";

  const W = window.WEDDING;

  const T = {
    locale: "it-IT",
    kicker: "Ci sposiamo",
    scrollHint: "Scorri per aprire",
    nav: { day: "Il giorno", places: "Luoghi", gifts: "Regali", rsvp: "Conferma", faq: "Info" },
    units: ["giorni", "ore", "minuti", "secondi"],
    today: "È oggi!",
    married: "Sposati!",
    addCal: "Aggiungi al calendario",
    dayTitle: "Il programma",
    dayKicker: "Il grande giorno",
    placesTitle: "Dove",
    placesKicker: "I luoghi",
    directions: "Indicazioni",
    giftsTitle: "Regali",
    giftsKicker: "Con il cuore",
    holder: "Intestatario",
    iban: "IBAN",
    bic: "BIC / SWIFT",
    bank: "Banca",
    reason: "Causale",
    copy: "Copia",
    copied: "Copiato negli appunti",
    rsvpTitle: "Ci sarai?",
    rsvpKicker: "Conferma la presenza",
    rsvpBy: (d) => `Vi chiediamo di confermare entro il <strong>${d}</strong>.`,
    rsvpForm: "Conferma la presenza",
    rsvpOr: "oppure scriveteci",
    faqTitle: "Buono a sapersi",
    faqKicker: "Domande frequenti",
    calTitle: (a, b) => `Matrimonio di ${a} e ${b}`,
  };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  // ── Ornament palette, taken from the manuscript ─────────────
  const C = {
    ivy: "#3f6b46",
    ivyHi: "#6c9a63",
    gold: "#c39a3f",
    goldDark: "#8a6a26",
    lapis: "#2f4f8f",
    rose: "#c47f86",
  };

  // An ivy leaf pointing "up" from its stalk at (0,0).
  const LEAF = "M0 0C-7-2-10-9-7-13C-5-16-2-15 0-13C2-15 5-16 7-13C10-9 7-2 0 0Z";
  const leaf = (x, y, r, s = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${LEAF}" fill="${C.ivy}"/><path d="M0 0V-11" stroke="${C.ivyHi}" stroke-width=".8" fill="none"/></g>`;
  // Gold trefoil (three bezants), like the gilded berries in the margins.
  const trefoil = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="${C.gold}" stroke="${C.goldDark}" stroke-width=".6"><circle cx="0" cy="-3.4" r="3.2"/><circle cx="-3" cy="2" r="3.2"/><circle cx="3" cy="2" r="3.2"/></g>`;

  // One repeatable tile of the marginal vine (60×200). Both ends meet seamlessly.
  const vineTile = `
    <path d="M30 0C10 25 10 75 30 100S50 175 30 200" fill="none" stroke="${C.ivy}" stroke-width="1.8"/>
    <path d="M19 23C28 22 36 26 40 31M41 177C32 178 24 174 20 169" fill="none" stroke="${C.ivy}" stroke-width="1"/>
    <path d="M15 44C6 41 4 32 9 29C12 28 13 31 11 32M45 156C54 159 56 168 51 171C48 172 47 169 49 168" fill="none" stroke="${C.ivy}" stroke-width=".9"/>
    ${leaf(15, 44, -62)}${leaf(17, 68, -122)}${leaf(19, 23, 38, 0.8)}
    ${leaf(45, 144, 62)}${leaf(43.5, 168, 122)}${leaf(41, 177, 218, 0.8)}
    ${trefoil(42, 35)}${trefoil(18, 166)}`;
  const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const ROOT = document.documentElement.style;
  ROOT.setProperty("--vine-v", svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 200" width="60" height="200">${vineTile}</svg>`));
  ROOT.setProperty("--vine-h", svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60" width="200" height="60"><g transform="matrix(0 1 1 0 0 0)">${vineTile}</g></svg>`));

  // A short vine used as a divider under titles.
  const vine = (cls = "vine") => `
    <svg class="${cls}" viewBox="0 0 240 40" aria-hidden="true">
      <path d="M6 20C36 4 58 36 88 20M152 20C182 4 204 36 234 20" fill="none" stroke="${C.ivy}" stroke-width="1.6"/>
      ${leaf(30, 11, -20, 0.8)}${leaf(60, 29, 160, 0.8)}${leaf(180, 11, 20, 0.8)}${leaf(210, 29, 200, 0.8)}
      ${trefoil(14, 26, 0.75)}${trefoil(226, 26, 0.75)}
      <g transform="translate(120 20)">
        <path d="M-30 0H30" stroke="${C.gold}" stroke-width="1"/>
        <rect x="-9" y="-9" width="18" height="18" transform="rotate(45)" fill="${C.lapis}" stroke="${C.gold}" stroke-width="1.6"/>
        ${trefoil(0, 0.5, 0.8)}
      </g>
    </svg>`;

  // The interlaced-squares ornament from the manuscript margin.
  const quatrefoil = (cls = "quatrefoil") => `
    <svg class="${cls}" viewBox="-50 -50 100 100" aria-hidden="true">
      <g fill="${C.ivy}">
        <path d="M0-48 7-36H-7Z"/><path d="M0 48 7 36H-7Z"/><path d="M-48 0-36 7V-7Z"/><path d="M48 0 36 7V-7Z"/>
      </g>
      <rect x="-29" y="-29" width="58" height="58" transform="rotate(45)" fill="#fbf6ea" stroke="${C.rose}" stroke-width="6"/>
      <rect x="-29" y="-29" width="58" height="58" fill="none" stroke="${C.ivy}" stroke-width="6"/>
      <rect x="-29" y="-29" width="58" height="58" transform="rotate(45)" fill="none" stroke="${C.gold}" stroke-width="1"/>
      <rect x="-29" y="-29" width="58" height="58" fill="none" stroke="${C.gold}" stroke-width="1"/>
      <g fill="${C.lapis}"><circle cx="0" cy="-13" r="11"/><circle cx="13" cy="0" r="11"/><circle cx="0" cy="13" r="11"/><circle cx="-13" cy="0" r="11"/><circle r="12"/></g>
      <g fill="#fff" opacity=".55"><circle cx="0" cy="-19" r="1"/><circle cx="19" cy="0" r="1"/><circle cx="0" cy="19" r="1"/><circle cx="-19" cy="0" r="1"/></g>
      ${trefoil(0, 0.5, 2.1)}
    </svg>`;

  // ── Icons ───────────────────────────────────────────────────
  const ICONS = {
    rings: '<circle cx="9" cy="15" r="5.5"/><circle cx="15" cy="15" r="5.5"/><path d="M10.5 6.5 12 4.5l1.5 2L12 8z"/>',
    glass: '<path d="M6 3h5l-.5 5a2 2 0 0 1-4 0z"/><path d="M13.5 3h5l-.5 5a2 2 0 0 1-4 0z"/><path d="M8.5 10v8M16 10v8M6.5 20h4M14 20h4"/>',
    dinner: '<path d="M7 3v6a2 2 0 0 0 2 2v10M11 3v6a2 2 0 0 1-2 2M9 3v5"/><path d="M17 21V3c-2 1.5-3 4.5-3 9h3"/>',
    cake: '<path d="M4 21h16v-7H4z"/><path d="M4 16.5c1.6 1.2 3.2 1.2 4.8 0s3.2-1.2 4.8 0 3.2 1.2 4.8 0"/><path d="M6 14v-3h12v3M12 11V8"/><path d="M12 5.5c-.8-.6-.8-1.6 0-2.5.8.9.8 1.9 0 2.5z"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    camera: '<path d="M3 8a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    chat: '<path d="M4 19.5 5.3 15A8 8 0 1 1 9 18.7z"/>',
  };
  const icon = (name, cls = "icon") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  // ── Dates ───────────────────────────────────────────────────
  const start = new Date(W.date);
  const end = W.end ? new Date(W.end) : new Date(start.getTime() + 10 * 3600e3);
  const fmt = (d, opts) => new Intl.DateTimeFormat(T.locale, { timeZone: W.timeZone, ...opts }).format(d);
  const longDate = fmt(start, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const shortDate = fmt(start, { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " · ");
  const initials = `${esc(W.couple.first[0])}<span>&amp;</span>${esc(W.couple.second[0])}`;

  // ── Sections ────────────────────────────────────────────────
  const sectionHead = (kicker, title) => `
    <header class="section-head reveal">
      <p class="kicker">${esc(kicker)}</p>
      <h2>${esc(title)}</h2>
      ${vine()}
    </header>`;

  // The book: scrolling unties the silver cord and opens the velvet cover onto the first page.
  const intro = () => `
    <section class="intro" id="top">
      <div class="intro-stage" id="stage">
        <div class="book-wrap">
          <div class="book">
            <article class="folio">
              <div class="folio-vine-top" aria-hidden="true"></div>
              <div class="folio-vine-left" aria-hidden="true"></div>
              ${quatrefoil("quatrefoil folio-quatrefoil")}
              <div class="folio-text">
                <p class="kicker">${esc(T.kicker)}</p>
                <h1 class="names">
                  <span class="name">${esc(W.couple.first)}</span>
                  <span class="amp">&amp;</span>
                  <span class="name">${esc(W.couple.second)}</span>
                </h1>
                ${vine()}
                <p class="folio-date">${esc(longDate)}</p>
                <p class="folio-place">${esc(W.place || "")}</p>
              </div>
            </article>
            <div class="cover" aria-hidden="true">
              <div class="cover-front">
                <div class="cover-tooling">
                  ${vine("vine cover-vine")}
                  <p class="cover-mono">${initials}</p>
                  <p class="cover-date">${esc(shortDate)}</p>
                  ${vine("vine cover-vine flip")}
                </div>
              </div>
              <div class="cover-back"></div>
            </div>
            <div class="cord" aria-hidden="true"><span class="cord-knot"></span></div>
          </div>
        </div>
        <p class="scroll-hint" aria-hidden="true">${esc(T.scrollHint)}${icon("down")}</p>
      </div>
    </section>`;

  const welcome = () => `
    <section class="hero">
      <div class="countdown reveal" id="countdown" aria-live="off"></div>
      <button class="btn btn-ghost reveal" data-action="ics">${icon("calendar")}<span>${esc(T.addCal)}</span></button>
      ${W.welcome ? `<p class="welcome reveal">${esc(W.welcome)}</p>` : ""}
    </section>`;

  const timeline = () =>
    !W.timeline?.length
      ? ""
      : `
    <section class="section" id="day">
      ${sectionHead(T.dayKicker, T.dayTitle)}
      <ol class="timeline">
        ${W.timeline
          .map(
            (e) => `
          <li class="tl-item reveal">
            <time class="tl-time">${esc(e.time)}</time>
            <span class="tl-dot">${icon(e.icon || "rings")}</span>
            <div class="tl-body">
              <h3>${esc(e.title)}</h3>
              ${e.place ? `<p class="tl-place">${esc(e.place)}</p>` : ""}
              ${e.text ? `<p class="tl-text">${esc(e.text)}</p>` : ""}
            </div>
          </li>`
          )
          .join("")}
      </ol>
    </section>`;

  const venues = () =>
    !W.venues?.length
      ? ""
      : `
    <section class="section section-tint" id="places">
      ${sectionHead(T.placesKicker, T.placesTitle)}
      <div class="cards">
        ${W.venues
          .map(
            (v) => `
          <article class="card venue reveal">
            <p class="card-label">${esc(v.label)}</p>
            <h3>${esc(v.name)}</h3>
            <p class="venue-address">${icon("pin")}<span>${esc(v.address)}</span></p>
            ${v.note ? `<p class="venue-note">${esc(v.note)}</p>` : ""}
            ${v.mapsUrl ? `<a class="btn btn-solid" href="${esc(v.mapsUrl)}" target="_blank" rel="noopener">${esc(T.directions)}${icon("arrow")}</a>` : ""}
          </article>`
          )
          .join("")}
      </div>
    </section>`;

  const copyRow = (label, value, mono = false, copyValue = value) =>
    !value
      ? ""
      : `
      <div class="bank-row">
        <dt>${esc(label)}</dt>
        <dd>
          <span class="${mono ? "mono" : ""}">${esc(value)}</span>
          <button class="copy" data-copy="${esc(copyValue)}" aria-label="${esc(T.copy)} ${esc(label)}">${icon("copy")}</button>
        </dd>
      </div>`;

  const gifts = () => {
    const g = W.gifts;
    if (!g) return "";
    const b = g.bank;
    return `
    <section class="section" id="gifts">
      ${sectionHead(T.giftsKicker, T.giftsTitle)}
      <div class="gift reveal">
        ${quatrefoil("quatrefoil gift-ornament")}
        ${g.intro ? `<p class="lead">${esc(g.intro)}</p>` : ""}
        ${
          b
            ? `<dl class="bank">
                ${copyRow(T.holder, b.holder)}
                ${copyRow(T.iban, b.iban, true, b.iban.replace(/\s/g, ""))}
                ${copyRow(T.bic, b.bic, true)}
                ${copyRow(T.bank, b.bankName)}
                ${copyRow(T.reason, b.reason)}
              </dl>`
            : ""
        }
        ${g.registry?.url ? `<a class="btn btn-ghost" href="${esc(g.registry.url)}" target="_blank" rel="noopener">${esc(g.registry.label)}${icon("arrow")}</a>` : ""}
      </div>
    </section>`;
  };

  const rsvp = () => {
    const r = W.rsvp;
    if (!r) return "";
    const deadline = r.deadline
      ? new Intl.DateTimeFormat(T.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
          new Date(r.deadline + "T12:00:00Z")
        )
      : null;
    const wa = (p) => "https://wa.me/" + p.replace(/[^\d]/g, "");
    return `
    <section class="section section-tint" id="rsvp">
      ${sectionHead(T.rsvpKicker, T.rsvpTitle)}
      <div class="rsvp reveal">
        ${deadline ? `<p class="lead">${T.rsvpBy(esc(deadline))}</p>` : ""}
        ${r.formUrl ? `<a class="btn btn-solid btn-lg" href="${esc(r.formUrl)}" target="_blank" rel="noopener">${esc(T.rsvpForm)}${icon("arrow")}</a>` : ""}
        ${
          r.contacts?.length
            ? `${r.formUrl ? `<p class="or">${esc(T.rsvpOr)}</p>` : ""}
               <ul class="contacts">
                 ${r.contacts
                   .map(
                     (c) => `
                   <li>
                     <span class="contact-name">${esc(c.name)}</span>
                     <a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>
                     <a class="chip" href="${esc(wa(c.phone))}" target="_blank" rel="noopener">${icon("chat")}WhatsApp</a>
                   </li>`
                   )
                   .join("")}
               </ul>`
            : ""
        }
      </div>
    </section>`;
  };

  const faq = () =>
    !W.faq?.length
      ? ""
      : `
    <section class="section" id="faq">
      ${sectionHead(T.faqKicker, T.faqTitle)}
      <div class="faq">
        ${W.faq
          .map(
            (f) => `
          <details class="reveal">
            <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
            <p>${esc(f.a)}</p>
          </details>`
          )
          .join("")}
      </div>
    </section>`;

  const footer = () => `
    <footer class="footer">
      <div class="footer-cord" aria-hidden="true"></div>
      ${W.closing ? `<p class="closing reveal">${esc(W.closing)}</p>` : ""}
      <p class="footer-names reveal">${esc(W.couple.first)} <span class="amp">&amp;</span> ${esc(W.couple.second)}</p>
      <p class="footer-date">${esc(shortDate)}</p>
    </footer>`;

  // ── Render ──────────────────────────────────────────────────
  const render = () => {
    document.title = `${W.couple.first} & ${W.couple.second} · ${shortDate}`;
    $("#monogram").innerHTML = initials;
    const links = [
      ["day", W.timeline?.length],
      ["places", W.venues?.length],
      ["gifts", W.gifts],
      ["rsvp", W.rsvp],
      ["faq", W.faq?.length],
    ].filter(([, on]) => on);
    $("#nav").innerHTML = links.map(([id]) => `<a href="#${id}" data-id="${id}">${esc(T.nav[id])}</a>`).join("");
    $("#app").innerHTML = intro() + welcome() + timeline() + venues() + gifts() + rsvp() + faq() + footer();
  };

  // ── Countdown ───────────────────────────────────────────────
  const tick = () => {
    const el = $("#countdown");
    if (!el) return;
    const now = Date.now();
    const diff = start.getTime() - now;
    if (now >= end.getTime()) return void (el.innerHTML = `<p class="countdown-msg">${esc(T.married)}</p>`);
    if (diff <= 0) return void (el.innerHTML = `<p class="countdown-msg">${esc(T.today)}</p>`);
    const s = Math.floor(diff / 1000);
    const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
    el.innerHTML = parts
      .map(
        (n, i) =>
          `<div class="cd-cell"><span class="cd-num">${i ? String(n).padStart(2, "0") : n}</span><span class="cd-unit">${esc(T.units[i])}</span></div>`
      )
      .join("");
    setTimeout(tick, 1000 - (now % 1000));
  };

  // ── Calendar (.ics) ─────────────────────────────────────────
  const icsDate = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const icsEsc = (s) => String(s).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
  const downloadIcs = () => {
    const venue = W.venues?.[0];
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//wedding//invite//IT",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${icsDate(start)}-wedding@invite`,
      `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(start)}`,
      `DTEND:${icsDate(end)}`,
      `SUMMARY:${icsEsc(T.calTitle(W.couple.first, W.couple.second))}`,
      venue ? `LOCATION:${icsEsc(`${venue.name}, ${venue.address}`)}` : "",
      `DESCRIPTION:${icsEsc(location.href.split("#")[0])}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].filter(Boolean);
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${W.couple.first}-${W.couple.second}.ics`.toLowerCase();
    document.body.appendChild(a);
    a.click();
    setTimeout(() => (URL.revokeObjectURL(a.href), a.remove()), 1000);
  };

  // ── Copy & toast ────────────────────────────────────────────
  let toastTimer;
  const toast = (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  };
  const copy = async (value, btn) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value });
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.classList.add("done");
    setTimeout(() => btn.classList.remove("done"), 1400);
    toast(T.copied);
  };

  // ── Book opening, driven by scroll ──────────────────────────
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let introEl, stageEl, ticking = false;
  const setBook = (p) => {
    const s = stageEl.style;
    s.setProperty("--untie", ease(clamp(p / 0.16)).toFixed(4));
    s.setProperty("--open", ease(clamp((p - 0.12) / 0.62)).toFixed(4));
    s.setProperty("--hint", (1 - clamp(p / 0.06)).toFixed(3));
  };
  const introProgress = () => {
    const r = introEl.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span) : 1;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      setBook(reduce ? 1 : introProgress());
      const bottom = introEl.getBoundingClientRect().bottom;
      $("#topbar").classList.toggle("shown", reduce || bottom < innerHeight * 0.6);
      $("#topbar").classList.toggle("scrolled", bottom < 80);
    });
  };

  // ── Reveal & scroll spy ─────────────────────────────────────
  const setupReveal = () => {
    const els = $$(".reveal");
    if (reduce || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((e) => obs.observe(e));
  };
  const setupScrollSpy = () => {
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.id === e.target.id));
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => spy.observe(s));
  };

  // ── Events ──────────────────────────────────────────────────
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) return copy(copyBtn.dataset.copy, copyBtn);
    if (e.target.closest('[data-action="ics"]')) return downloadIcs();
  });

  render();
  introEl = $(".intro");
  stageEl = $("#stage");
  if (reduce) document.documentElement.classList.add("reduce-motion");
  setupReveal();
  setupScrollSpy();
  tick();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
})();
