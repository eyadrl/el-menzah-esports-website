// Loads content/*.json and renders it into the page.
// Each page only fetches the JSON files it actually needs.
(function () {
  async function getJSON(path) {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load " + path);
    return res.json();
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ---------- Footer (every page) ----------
  async function renderFooter() {
    const el = document.querySelector("[data-footer-social]");
    if (!el) return;
    try {
      const home = await getJSON("content/home.json");
      const legal = document.querySelector("[data-footer-legal]");
      if (legal) legal.textContent = "© " + new Date().getFullYear() + " " + home.footer_tagline;
      el.innerHTML =
        '<a href="' + home.instagram_url + '" target="_blank" rel="noopener">Instagram</a>' +
        '<a href="' + home.facebook_url + '" target="_blank" rel="noopener">Facebook</a>';
    } catch (e) { console.error(e); }
  }

  // ---------- Home page ----------
  async function renderHome() {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    try {
      const d = await getJSON("content/home.json");
      document.querySelector("[data-hero-eyebrow]").textContent = d.hero_eyebrow;
      document.querySelector("[data-hero-title]").innerHTML =
        escapeHTML(d.hero_title_main) + "<br><em>" + escapeHTML(d.hero_title_accent) + "</em>";
      document.querySelector("[data-hero-sub]").textContent = d.hero_sub;
      document.querySelector("[data-hero-primary]").textContent = d.hero_primary_label;
      document.querySelector("[data-hero-primary]").href = d.hero_primary_url;
      document.querySelector("[data-hero-secondary]").textContent = d.hero_secondary_label;
      document.querySelector("[data-hero-secondary]").href = d.hero_secondary_url;

      const marquee = document.querySelector("[data-marquee]");
      if (marquee) {
        const items = d.marquee.map((m) => "<span>" + escapeHTML(m) + "</span>").join("");
        marquee.innerHTML = items + items; // duplicate for seamless scroll
      }

      document.querySelector("[data-about-eyebrow]").textContent = d.about_eyebrow;
      document.querySelector("[data-about-title]").innerHTML = d.about_title;
      document.querySelector("[data-about-body]").innerHTML = d.about_paragraphs
        .map((p) => "<p>" + p + "</p>")
        .join("");
      document.querySelector("[data-about-stats]").innerHTML = d.about_stats
        .map(
          (s) =>
            '<div class="stat"><div class="num">' +
            escapeHTML(s.num) +
            '</div><div class="lbl">' +
            escapeHTML(s.label) +
            "</div></div>"
        )
        .join("");
    } catch (e) { console.error(e); }
  }

  // ---------- Games page ----------
  async function renderGames() {
    const grid = document.querySelector("[data-games-grid]");
    if (!grid) return;
    try {
      const d = await getJSON("content/games.json");
      document.querySelector("[data-page-eyebrow]").textContent = d.eyebrow;
      document.querySelector("[data-page-title]").textContent = d.title;
      document.querySelector("[data-page-intro]").textContent = d.intro;
      grid.innerHTML = d.games
        .map(
          (g) =>
            '<div class="game-hex"><div class="shape"><img src="' +
            g.logo +
            '" alt="' +
            escapeHTML(g.name) +
            ' logo" loading="lazy"></div><div class="glabel">' +
            escapeHTML(g.name) +
            "</div></div>"
        )
        .join("");
    } catch (e) { console.error(e); }
  }

  // ---------- Squad page ----------
  async function renderSquad() {
    const grid = document.querySelector("[data-squad-grid]");
    if (!grid) return;
    try {
      const d = await getJSON("content/squad.json");
      document.querySelector("[data-page-eyebrow]").textContent = d.eyebrow;
      document.querySelector("[data-page-title]").textContent = d.title;
      document.querySelector("[data-page-intro]").textContent = d.intro;

      const stats = document.querySelector("[data-squad-stats]");
      if (stats) {
        stats.innerHTML = d.stats
          .map(
            (s) =>
              '<div class="stat"><div class="num">' +
              escapeHTML(s.num) +
              '</div><div class="lbl">' +
              escapeHTML(s.label) +
              "</div></div>"
          )
          .join("");
      }

      grid.innerHTML = d.players
        .map((p) => {
          const games = p.games.map((g) => "<span>" + escapeHTML(g) + "</span>").join("");
          const badge = p.badge ? '<div class="player-badge">' + escapeHTML(p.badge) + "</div>" : "";
          return (
            '<a class="player-card" href="' +
            p.url +
            '" target="_blank" rel="noopener">' +
            '<div class="player-hex">' +
            escapeHTML(p.initials) +
            '</div><div class="player-role">' +
            p.flag +
            ' Player</div><h3>' +
            escapeHTML(p.name) +
            '</h3><div class="player-tag">' +
            escapeHTML(p.tag) +
            '</div><div class="player-meta">' +
            escapeHTML(p.meta) +
            '</div><div class="player-games">' +
            games +
            "</div>" +
            badge +
            "</a>"
          );
        })
        .join("");

      const staff = document.querySelector("[data-squad-staff]");
      if (staff) staff.innerHTML = '<div class="player-role">Also Assigned</div><strong>' + escapeHTML(d.also_assigned) + "</strong>";

      const source = document.querySelector("[data-squad-source]");
      if (source) {
        source.innerHTML =
          d.source_note.replace(
            "esports.tunesf.com",
            '<a href="' + d.source_url + '" target="_blank" rel="noopener">esports.tunesf.com</a>'
          );
      }
    } catch (e) { console.error(e); }
  }

  // ---------- Coaches page ----------
  async function renderCoaches() {
    const grid = document.querySelector("[data-coach-grid]");
    if (!grid) return;
    try {
      const d = await getJSON("content/coaches.json");
      document.querySelector("[data-page-eyebrow]").textContent = d.eyebrow;
      document.querySelector("[data-page-title]").textContent = d.title;
      document.querySelector("[data-page-intro]").textContent = d.intro;

      grid.innerHTML = d.coaches
        .map(
          (c) =>
            '<div class="coach-card"><div class="coach-photo"></div><div class="fade"></div>' +
            '<div class="coach-info"><div class="role">' +
            escapeHTML(c.role) +
            "</div><h3>" +
            escapeHTML(c.name) +
            '</h3><div class="player-meta" style="margin-bottom:8px;">' +
            escapeHTML(c.meta) +
            "</div><p>" +
            escapeHTML(c.bio) +
            "</p></div></div>"
        )
        .join("");

      const staff = document.querySelector("[data-coach-staff]");
      if (staff) staff.innerHTML = '<div class="player-role">Also Assigned</div><strong>' + escapeHTML(d.also_assigned) + "</strong>";

      const source = document.querySelector("[data-coach-source]");
      if (source) source.textContent = d.source_note;
    } catch (e) { console.error(e); }
  }

  // ---------- Road page ----------
  async function renderRoad() {
    const tl = document.querySelector("[data-timeline]");
    if (!tl) return;
    try {
      const d = await getJSON("content/road.json");
      document.querySelector("[data-page-eyebrow]").textContent = d.eyebrow;
      document.querySelector("[data-page-title]").textContent = d.title;
      document.querySelector("[data-page-intro]").textContent = d.intro;

      tl.innerHTML = d.steps
        .map(
          (s) =>
            '<div class="tl-item' +
            (s.active ? " active" : "") +
            '"><div class="tl-hex">' +
            escapeHTML(s.num) +
            '</div><div class="tl-body"><h4>' +
            escapeHTML(s.title) +
            "</h4><span>" +
            escapeHTML(s.sub) +
            "</span></div></div>"
        )
        .join("");
    } catch (e) { console.error(e); }
  }

  // ---------- Join page ----------
  async function renderJoin() {
    const el = document.querySelector("[data-join]");
    if (!el) return;
    try {
      const d = await getJSON("content/join.json");
      document.querySelector("[data-join-eyebrow]").textContent = d.eyebrow;
      document.querySelector("[data-join-title]").textContent = d.title;
      document.querySelector("[data-join-body]").textContent = d.body;
      const primary = document.querySelector("[data-join-primary]");
      primary.textContent = d.apply_label;
      primary.href = d.apply_url;
      const secondary = document.querySelector("[data-join-secondary]");
      secondary.textContent = d.contact_label;
      secondary.href = d.contact_url;
    } catch (e) { console.error(e); }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderFooter();
    renderHome();
    renderGames();
    renderSquad();
    renderCoaches();
    renderRoad();
    renderJoin();
  });
})();
