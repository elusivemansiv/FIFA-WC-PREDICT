// ═══════════════════════════════════════════════════════════════
// FIFA WORLD CUP 2026™ PREDICTOR — MAIN APPLICATION
// Groups · Bracket · Journey · Simulation · Sharing
// ═══════════════════════════════════════════════════════════════

(function () {
  "use strict";

  // ─── STATE ──────────────────────────────────────────────────
  const STATE = {
    lang: localStorage.getItem("wc26_lang") || "en",
    theme: "light",  // Always light theme
    currentSection: "hero",
    currentGroup: "A",
    groupScores: {},    // { "A1": { home: 2, away: 1 }, ... }
    koScores: {},       // { "R32_1": { home: 2, away: 1, penaltyWinner: null }, ... }
    selectedJourneyTeam: null,
    pendingPenalty: null,
    scheduleFilter: "all",
  };

  const flagImages = {};
  const trophyImage = new Image();
  trophyImage.src = "assets/trophy.png";
  const trophySvg = new Image();
  trophySvg.src = "assets/trophy.svg";
  let transparentTrophy = null;

  function preloadTrophy() {
    const img = new Image();
    img.src = "assets/trophy.png";
    img.onload = () => {
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = img.naturalWidth;
      tempCanvas.height = img.naturalHeight;
      const tempCtx = tempCanvas.getContext("2d");
      tempCtx.drawImage(img, 0, 0);

      const imgData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
      const data = imgData.data;

      // Chroma-key black background to transparent
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Pure black is 0, 0, 0. In generated image, background is very dark.
        // Let's make pixels transparent if r, g, b are all less than 15.
        if (r < 15 && g < 15 && b < 15) {
          data[i + 3] = 0;
        } else {
          // Antialiasing border transition
          const maxVal = Math.max(r, g, b);
          if (maxVal < 32) {
            data[i + 3] = Math.round(255 * ((maxVal - 15) / 17));
          }
        }
      }

      tempCtx.putImageData(imgData, 0, 0);
      transparentTrophy = new Image();
      transparentTrophy.src = tempCanvas.toDataURL("image/png");
    };
  }

  function preloadFlags() {
    Object.keys(TEAMS).forEach((teamId) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = getTeamFlagUrl(teamId);
      flagImages[teamId] = img;
    });
  }

  // ─── DOM CACHE ──────────────────────────────────────────────
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // ─── INIT ───────────────────────────────────────────────────
  function init() {
    preloadTrophy();
    preloadFlags();
    loadState();
    applyTheme();
    applyLang();
    createHeroParticles();
    startCountdown();
    renderGroupTabs();
    renderGroupContent(STATE.currentGroup);
    renderBracketRoundLabels();
    renderKnockoutBracket();
    renderJourneySelector();
    renderSchedule();
    bindEvents();
    updateGroupProgress();
    checkGroupsComplete();

    // Hide loader
    setTimeout(() => {
      const loader = $("#loader");
      if (loader) loader.classList.add("hidden");
    }, 800);
  }

  // ─── STORAGE ────────────────────────────────────────────────
  function saveState() {
    const data = {
      groupScores: STATE.groupScores,
      koScores: STATE.koScores,
      lang: STATE.lang,
      theme: STATE.theme,
    };
    localStorage.setItem("wc26_state", JSON.stringify(data));
    localStorage.setItem("wc26_lang", STATE.lang);
    localStorage.setItem("wc26_theme", STATE.theme);
  }

  function loadState() {
    try {
      const saved = localStorage.getItem("wc26_state");
      if (saved) {
        const data = JSON.parse(saved);
        STATE.groupScores = data.groupScores || {};
        STATE.koScores = data.koScores || {};
        if (data.lang) STATE.lang = data.lang;
        if (data.theme) STATE.theme = data.theme;
      }
    } catch (e) {
      console.warn("Could not load saved state:", e);
    }
  }

  // ─── THEME ──────────────────────────────────────────────────
  function applyTheme() {
    // Always force light theme
    document.documentElement.setAttribute("data-theme", "light");
  }

  function toggleTheme() {
    // Disabled - always light
    applyTheme();
  }

  // ─── i18n ───────────────────────────────────────────────────
  function t(key) {
    return (LANG[STATE.lang] && LANG[STATE.lang][key]) || key;
  }

  function teamName(teamId) {
    const team = TEAMS[teamId];
    return team ? team.name[STATE.lang] || team.name.en : "TBD";
  }

  function getTeamFlagUrl(teamId) {
    if (!teamId) return "";
    const mapping = {
      MEX: 'mx', KOR: 'kr', RSA: 'za', CZE: 'cz',
      CAN: 'ca', SUI: 'ch', QAT: 'qa', BIH: 'ba',
      BRA: 'br', MAR: 'ma', SCO: 'gb-sct', HAI: 'ht',
      USA: 'us', PAR: 'py', AUS: 'au', TUR: 'tr',
      GER: 'de', ECU: 'ec', CIV: 'ci', CUW: 'cw',
      NED: 'nl', JPN: 'jp', TUN: 'tn', SWE: 'se',
      BEL: 'be', IRN: 'ir', EGY: 'eg', NZL: 'nz',
      ESP: 'es', URU: 'uy', KSA: 'sa', CPV: 'cv',
      FRA: 'fr', SEN: 'sn', NOR: 'no', IRQ: 'iq',
      ARG: 'ar', AUT: 'at', ALG: 'dz', JOR: 'jo',
      POR: 'pt', COL: 'co', UZB: 'uz', COD: 'cd',
      ENG: 'gb-eng', CRO: 'hr', PAN: 'pa', GHA: 'gh'
    };
    const code = mapping[teamId.toUpperCase()] || 'us';
    return `https://flagcdn.com/${code}.svg`;
  }

  function teamFlagHtml(teamId) {
    if (!teamId) return "❓";
    const url = getTeamFlagUrl(teamId);
    return `<img src="${url}" class="flag-img" alt="${teamId}" loading="lazy">`;
  }

  function applyLang() {
    document.body.setAttribute("data-lang", STATE.lang);
    const langLabel = $("#lang-label");
    if (langLabel) langLabel.textContent = STATE.lang === "en" ? "BN" : "EN";

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (LANG[STATE.lang] && LANG[STATE.lang][key]) {
        el.textContent = LANG[STATE.lang][key];
      }
    });
  }

  function toggleLang() {
    STATE.lang = STATE.lang === "en" ? "bn" : "en";
    applyLang();
    renderGroupContent(STATE.currentGroup);
    renderKnockoutBracket();
    renderJourneySelector();
    if (STATE.selectedJourneyTeam) renderJourneyPath(STATE.selectedJourneyTeam);
    updateGroupProgress();
    checkGroupsComplete();
    saveState();
  }

  // ─── NAVIGATION ─────────────────────────────────────────────
  function navigateTo(section) {
    STATE.currentSection = section;
    $$(".section").forEach((s) => s.classList.remove("active"));
    const target = $(`#section-${section}`);
    if (target) {
      target.classList.add("active");
      target.classList.add("fade-in");
      setTimeout(() => target.classList.remove("fade-in"), 400);
    }

    $$(".nav-btn").forEach((b) => b.classList.remove("active"));
    const navBtn = $(`[data-section="${section}"]`);
    if (navBtn) navBtn.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ─── COUNTDOWN ──────────────────────────────────────────────
  function startCountdown() {
    const target = new Date("2026-06-11T00:00:00-05:00").getTime();
    function update() {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        $("#cd-days").textContent = "00";
        $("#cd-hours").textContent = "00";
        $("#cd-mins").textContent = "00";
        $("#cd-secs").textContent = "00";
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      $("#cd-days").textContent = String(d).padStart(2, "0");
      $("#cd-hours").textContent = String(h).padStart(2, "0");
      $("#cd-mins").textContent = String(m).padStart(2, "0");
      $("#cd-secs").textContent = String(s).padStart(2, "0");
    }
    update();
    setInterval(update, 1000);
  }

  // ─── HERO PARTICLES ─────────────────────────────────────────
  function createHeroParticles() {
    const container = $("#hero-particles");
    if (!container) return;
    for (let i = 0; i < 30; i++) {
      const p = document.createElement("div");
      p.className = "hero-particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.top = Math.random() * 100 + "%";
      p.style.animationDelay = Math.random() * 8 + "s";
      p.style.animationDuration = 6 + Math.random() * 6 + "s";
      p.style.width = p.style.height = 2 + Math.random() * 4 + "px";
      container.appendChild(p);
    }
  }

  // ═══════════════════════════════════════════════════════════
  // SCHEDULE SECTION
  // ═══════════════════════════════════════════════════════════

  function getGroupMatchLabel(matchId) {
    // e.g. "A1" -> "Group A", "R32_1" -> "Round of 32", etc.
    const m = matchId.match(/^([A-L])(\d)$/);
    if (m) return `Group ${m[1]}`;
    if (matchId.startsWith("R32_")) return "Round of 32";
    if (matchId.startsWith("R16_")) return "Round of 16";
    if (matchId.startsWith("QF_")) return "Quarter-Final";
    if (matchId.startsWith("SF_")) return "Semi-Final";
    if (matchId === "3RD") return "3rd Place Play-off";
    if (matchId === "FINAL") return "FINAL 🏆";
    return matchId;
  }

  function getScheduleTeams(matchId, info) {
    // For group matches: look up home/away from generateGroupFixtures
    const m = matchId.match(/^([A-L])(\d)$/);
    if (m) {
      const groupId = m[1];
      const fixtures = generateGroupFixtures(groupId);
      const fixture = fixtures.find((f) => f.id === matchId);
      if (fixture) {
        return {
          home: fixture.home,
          away: fixture.away,
          isGroup: true,
        };
      }
    }
    // For knockout: use getKoMatchTeams
    const teams = getKoMatchTeams(matchId);
    return { home: teams.home, away: teams.away, isGroup: false };
  }

  function renderScheduleMatchCard(info, isKnockout) {
    const teams = getScheduleTeams(info.matchId, info);
    const groupLabel = getGroupMatchLabel(info.matchId);
    const badgeClass = isKnockout ? "knockout" : "";

    const homeHtml = teams.home
      ? `<div class="schedule-team home">
          <span class="team-flag">${teamFlagHtml(teams.home)}</span>
          <span class="schedule-team-name">${teamName(teams.home)}</span>
        </div>`
      : `<div class="schedule-team home">
          <span class="schedule-team-tbd">TBD</span>
        </div>`;

    const awayHtml = teams.away
      ? `<div class="schedule-team away">
          <span class="schedule-team-name">${teamName(teams.away)}</span>
          <span class="team-flag">${teamFlagHtml(teams.away)}</span>
        </div>`
      : `<div class="schedule-team away">
          <span class="schedule-team-tbd">TBD</span>
        </div>`;

    return `
    <div class="schedule-match-card ${isKnockout ? "knockout-match" : ""}">
      <div class="schedule-match-meta">
        <span class="schedule-group-badge ${badgeClass}">${groupLabel}</span>
        <span class="schedule-match-num">Match #${info.matchNum}</span>
      </div>
      <div class="schedule-match-teams">
        ${homeHtml}
        <div class="schedule-vs-block">
          <span class="schedule-vs-text">VS</span>
        </div>
        ${awayHtml}
      </div>
      <div class="schedule-match-venue">
        <span class="schedule-venue-icon">🏟️</span>
        <span class="schedule-venue-text">${info.venue}</span>
        <span class="schedule-venue-sep">•</span>
        <span class="schedule-city-text">${info.city}</span>
      </div>
    </div>`;
  }

  function renderSchedule() {
    const container = $("#schedule-content");
    if (!container) return;

    const filter = STATE.scheduleFilter || "all";

    // Combine all schedule entries
    let allEntries = [];
    if (filter === "all" || filter === "group") {
      allEntries = allEntries.concat(GROUP_SCHEDULE.map((e) => ({ ...e, isKnockout: false })));
    }
    if (filter === "all" || filter === "knockout") {
      allEntries = allEntries.concat(KO_SCHEDULE.map((e) => ({ ...e, isKnockout: true })));
    }

    // Sort by matchNum
    allEntries.sort((a, b) => a.matchNum - b.matchNum);

    // Group by date
    const byDate = {};
    allEntries.forEach((entry) => {
      if (!byDate[entry.date]) byDate[entry.date] = [];
      byDate[entry.date].push(entry);
    });

    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

    let html = "";
    Object.keys(byDate).sort().forEach((dateStr) => {
      const matches = byDate[dateStr];
      const [y, mo, d] = dateStr.split("-").map(Number);
      const dateObj = new Date(y, mo - 1, d);
      const dayName = days[dateObj.getDay()];
      const fullDate = `${dayName}, ${months[mo - 1]} ${d}, ${y}`;
      const shortDay = dayName.substring(0, 3).toUpperCase();

      html += `<div class="schedule-date-group">
        <div class="schedule-date-header">
          <span class="schedule-date-day">${shortDay}</span>
          <span class="schedule-date-full">${months[mo-1]} ${d}, ${y}</span>
          <span class="schedule-date-count">${matches.length} match${matches.length > 1 ? "es" : ""}</span>
        </div>
        <div class="schedule-matches-list">
          ${matches.map((m) => renderScheduleMatchCard(m, m.isKnockout)).join("")}
        </div>
      </div>`;
    });

    if (!html) {
      html = `<div style="text-align:center;padding:40px;color:var(--text-muted);">No matches to display.</div>`;
    }

    container.innerHTML = html;
    container.classList.add("fade-in");
    setTimeout(() => container.classList.remove("fade-in"), 400);
  }

  // ═══════════════════════════════════════════════════════════
  // GROUP STAGE
  // ═══════════════════════════════════════════════════════════

  function renderGroupTabs() {
    const container = $("#group-tabs");
    if (!container) return;
    container.innerHTML = GROUP_LETTERS.map((g) => {
      const isActive = g === STATE.currentGroup ? "active" : "";
      const fixtures = generateGroupFixtures(g);
      const allFilled = fixtures.every(
        (f) =>
          STATE.groupScores[f.id] &&
          STATE.groupScores[f.id].home !== "" &&
          STATE.groupScores[f.id].away !== ""
      );
      const completed = allFilled ? "completed" : "";
      return `<button class="group-tab ${isActive} ${completed}" data-group="${g}">${t("group")} ${g}</button>`;
    }).join("");
  }

  function renderGroupContent(groupId) {
    STATE.currentGroup = groupId;
    const container = $("#group-content");
    if (!container) return;

    const fixtures = generateGroupFixtures(groupId);
    const matchdays = [1, 2, 3];

    let matchHtml = '<div class="match-list">';
    matchdays.forEach((md) => {
      matchHtml += `<div class="match-day-label"><span>${t("matchday")} ${md}</span></div>`;
      fixtures
        .filter((f) => f.matchday === md)
        .forEach((f) => {
          const score = STATE.groupScores[f.id] || { home: "", away: "" };
          const filled = score.home !== "" && score.away !== "" ? "filled" : "";
          const home = TEAMS[f.home];
          const away = TEAMS[f.away];
          matchHtml += `
          <div class="match-card ${filled}" data-match="${f.id}">
            <div class="match-team home">
              <span class="team-flag">${teamFlagHtml(f.home)}</span>
              <span class="team-name">${teamName(f.home)}</span>
            </div>
            <div class="match-score">
              <input type="number" class="score-input" id="score-${f.id}-home"
                     data-match="${f.id}" data-side="home"
                     value="${score.home}" min="0" max="20" inputmode="numeric" placeholder="-">
              <span class="score-sep">:</span>
              <input type="number" class="score-input" id="score-${f.id}-away"
                     data-match="${f.id}" data-side="away"
                     value="${score.away}" min="0" max="20" inputmode="numeric" placeholder="-">
            </div>
            <div class="match-team away">
              <span class="team-flag">${teamFlagHtml(f.away)}</span>
              <span class="team-name">${teamName(f.away)}</span>
            </div>
          </div>`;
        });
    });
    matchHtml += "</div>";

    // Standings
    const standings = calcGroupStandings(groupId);
    let standingsHtml = `
    <div class="standings-container">
      <div class="standings-title">📋 ${t("group")} ${groupId} — ${t("points")}</div>
      <table class="standings-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${t("team")}</th>
            <th>${t("played")}</th>
            <th>${t("won")}</th>
            <th>${t("drawn")}</th>
            <th>${t("lost")}</th>
            <th>${t("goalDifference")}</th>
            <th>${t("points")}</th>
          </tr>
        </thead>
        <tbody>`;

    standings.forEach((row, i) => {
      const team = TEAMS[row.id];
      let rowClass = "";
      if (i < 2) rowClass = "qualified";
      else if (i === 2) rowClass = "third-qualified";
      else rowClass = "eliminated";

      standingsHtml += `
          <tr class="${rowClass}">
            <td>${i + 1}</td>
            <td>
              <div class="standings-team">
                <span class="team-flag">${teamFlagHtml(row.id)}</span>
                <span class="team-name">${teamName(row.id)}</span>
              </div>
            </td>
            <td>${row.p}</td>
            <td>${row.w}</td>
            <td>${row.d}</td>
            <td>${row.l}</td>
            <td>${row.gd > 0 ? "+" : ""}${row.gd}</td>
            <td>${row.pts}</td>
          </tr>`;
    });

    standingsHtml += "</tbody></table></div>";

    container.innerHTML = matchHtml + standingsHtml;
    container.classList.add("fade-in");
    setTimeout(() => container.classList.remove("fade-in"), 400);

    // Update tabs
    $$(".group-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.group === groupId);
    });
  }

  // ─── GROUP STANDINGS CALCULATOR ─────────────────────────────
  function calcGroupStandings(groupId) {
    const teamIds = GROUPS[groupId];
    const fixtures = generateGroupFixtures(groupId);
    const stats = {};

    teamIds.forEach((id) => {
      stats[id] = { id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
    });

    fixtures.forEach((f) => {
      const score = STATE.groupScores[f.id];
      if (!score || score.home === "" || score.away === "") return;

      const h = parseInt(score.home);
      const a = parseInt(score.away);
      if (isNaN(h) || isNaN(a)) return;

      stats[f.home].p++;
      stats[f.away].p++;
      stats[f.home].gf += h;
      stats[f.home].ga += a;
      stats[f.away].gf += a;
      stats[f.away].ga += h;

      if (h > a) {
        stats[f.home].w++;
        stats[f.home].pts += 3;
        stats[f.away].l++;
      } else if (h < a) {
        stats[f.away].w++;
        stats[f.away].pts += 3;
        stats[f.home].l++;
      } else {
        stats[f.home].d++;
        stats[f.away].d++;
        stats[f.home].pts++;
        stats[f.away].pts++;
      }
    });

    // Compute GD
    Object.values(stats).forEach((s) => (s.gd = s.gf - s.ga));

    // Sort: Points > GD > GF > FIFA Ranking (strength)
    return Object.values(stats).sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.gd !== a.gd) return b.gd - a.gd;
      if (b.gf !== a.gf) return b.gf - a.gf;
      return (TEAMS[b.id].strength || 0) - (TEAMS[a.id].strength || 0);
    });
  }

  // ─── BEST THIRD PLACE ──────────────────────────────────────
  function calcBestThirdPlaceTeams() {
    const thirdPlaced = [];
    GROUP_LETTERS.forEach((g) => {
      const standings = calcGroupStandings(g);
      if (standings.length >= 3 && standings[2].p > 0) {
        thirdPlaced.push({ ...standings[2], group: g });
      }
    });

    // Sort by pts > gd > gf > strength
    thirdPlaced.sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.gd !== a.gd) return b.gd - a.gd;
      if (b.gf !== a.gf) return b.gf - a.gf;
      return (TEAMS[b.id].strength || 0) - (TEAMS[a.id].strength || 0);
    });

    return thirdPlaced;
  }

  function getQualifiedTeams() {
    const qualified = { winners: {}, runnersUp: {}, thirdPlace: [] };
    let allGroupsComplete = true;

    GROUP_LETTERS.forEach((g) => {
      const standings = calcGroupStandings(g);
      const fixtures = generateGroupFixtures(g);
      const complete = fixtures.every(
        (f) =>
          STATE.groupScores[f.id] &&
          STATE.groupScores[f.id].home !== "" &&
          STATE.groupScores[f.id].away !== ""
      );
      if (!complete) allGroupsComplete = false;

      if (standings.length >= 2) {
        qualified.winners[g] = standings[0].id;
        qualified.runnersUp[g] = standings[1].id;
      }
    });

    if (allGroupsComplete) {
      const thirdPlaced = calcBestThirdPlaceTeams();
      qualified.thirdPlace = thirdPlaced.slice(0, 8).map((t) => t.id);
    }

    qualified.allGroupsComplete = allGroupsComplete;
    return qualified;
  }

  // ─── UPDATE PROGRESS ───────────────────────────────────────
  function updateGroupProgress() {
    let total = 0;
    let filled = 0;
    GROUP_LETTERS.forEach((g) => {
      const fixtures = generateGroupFixtures(g);
      total += fixtures.length;
      fixtures.forEach((f) => {
        const score = STATE.groupScores[f.id];
        if (score && score.home !== "" && score.away !== "") filled++;
      });
    });

    const pct = total > 0 ? (filled / total) * 100 : 0;
    const fillEl = $("#group-progress-fill");
    const countEl = $("#group-progress-count");
    if (fillEl) fillEl.style.width = pct + "%";
    if (countEl) countEl.textContent = `${filled}/${total} ${t("matchesCompleted")}`;

    // Update group tabs completion
    renderGroupTabs();
  }

  function checkGroupsComplete() {
    const qualified = getQualifiedTeams();
    const banner = $("#groups-complete-banner");
    const tracker = $("#third-place-tracker");

    if (qualified.allGroupsComplete) {
      if (banner) banner.style.display = "block";
      if (tracker) {
        tracker.style.display = "block";
        renderThirdPlaceTable();
      }
      // Auto-populate bracket
      renderKnockoutBracket();
    } else {
      if (banner) banner.style.display = "none";
      if (tracker) {
        // Show partial third place data if any groups complete
        const thirdPlaced = calcBestThirdPlaceTeams();
        if (thirdPlaced.length > 0) {
          tracker.style.display = "block";
          renderThirdPlaceTable();
        }
      }
    }
  }

  function renderThirdPlaceTable() {
    const container = $("#third-place-table");
    if (!container) return;

    const thirdPlaced = calcBestThirdPlaceTeams();
    if (thirdPlaced.length === 0) {
      container.innerHTML = "";
      return;
    }

    let html = `<table class="standings-table">
      <thead>
        <tr>
          <th>#</th>
          <th>${t("team")}</th>
          <th>${t("group")}</th>
          <th>${t("played")}</th>
          <th>${t("won")}</th>
          <th>${t("drawn")}</th>
          <th>${t("lost")}</th>
          <th>${t("goalDifference")}</th>
          <th>${t("points")}</th>
        </tr>
      </thead>
      <tbody>`;

    thirdPlaced.forEach((row, i) => {
      const team = TEAMS[row.id];
      const rowClass = i < 8 ? "third-qualified" : "eliminated";
      html += `
        <tr class="${rowClass}">
          <td>${i + 1}</td>
          <td>
            <div class="standings-team">
              <span class="team-flag">${teamFlagHtml(row.id)}</span>
              <span class="team-name">${teamName(row.id)}</span>
            </div>
          </td>
          <td>${row.group}</td>
          <td>${row.p}</td>
          <td>${row.w}</td>
          <td>${row.d}</td>
          <td>${row.l}</td>
          <td>${row.gd > 0 ? "+" : ""}${row.gd}</td>
          <td>${row.pts}</td>
        </tr>`;
    });

    html += "</tbody></table>";
    container.innerHTML = html;
  }

  // ═══════════════════════════════════════════════════════════
  // KNOCKOUT BRACKET
  // ═══════════════════════════════════════════════════════════

  function renderBracketRoundLabels() {
    const container = $("#bracket-round-labels");
    if (!container) return;
    const rounds = [
      { id: "r32", label: t("roundOf32"), icon: "🏟️" },
      { id: "r16", label: t("roundOf16"), icon: "⚡" },
      { id: "qf", label: t("quarterFinals"), icon: "🔥" },
      { id: "sf", label: t("semiFinals"), icon: "🌟" },
      { id: "final", label: t("final"), icon: "🏆" },
    ];
    container.innerHTML = rounds
      .map(
        (r, i) =>
          `<button class="round-label-btn ${i === 0 ? "active" : ""}" data-round="${r.id}">${r.icon === "🏆" ? `<img src="assets/trophy.svg" class="tab-trophy-img" alt="">` : r.icon} ${r.label}</button>`
      )
      .join("");
  }

  function resolveR32Team(slot) {
    const qualified = getQualifiedTeams();
    if (!qualified.allGroupsComplete) return null;

    if (slot.startsWith("1")) {
      // Group winner: "1A" -> winner of group A
      const g = slot[1];
      return qualified.winners[g] || null;
    } else if (slot.startsWith("2")) {
      // Runner up: "2A" -> runner-up of group A
      const g = slot[1];
      return qualified.runnersUp[g] || null;
    } else if (slot.startsWith("3rd_")) {
      // Best third place
      const idx = parseInt(slot.split("_")[1]) - 1;
      return qualified.thirdPlace[idx] || null;
    }
    return null;
  }

  function getKoMatchTeams(matchId) {
    // For R32 matches, resolve from group results
    const r32Match = R32_TEMPLATE.find((m) => m.id === matchId);
    if (r32Match) {
      return {
        home: resolveR32Team(r32Match.home),
        away: resolveR32Team(r32Match.away),
      };
    }

    // For R16+, resolve from previous round winners
    const templates = [
      ...R16_TEMPLATE,
      ...QF_TEMPLATE,
      ...SF_TEMPLATE,
      FINAL_TEMPLATE,
      THIRD_PLACE_TEMPLATE,
    ];
    const tmpl = templates.find((m) => m.id === matchId);
    if (!tmpl) return { home: null, away: null };

    function getWinner(prevMatchId) {
      if (prevMatchId.endsWith("_loser")) {
        const actualId = prevMatchId.replace("_loser", "");
        return getKoMatchLoser(actualId);
      }
      const prevTeams = getKoMatchTeams(prevMatchId);
      const prevScore = STATE.koScores[prevMatchId];
      if (!prevTeams.home || !prevTeams.away || !prevScore) return null;

      const h = parseInt(prevScore.home);
      const a = parseInt(prevScore.away);
      if (isNaN(h) || isNaN(a)) return null;

      if (h > a) return prevTeams.home;
      if (a > h) return prevTeams.away;
      // Draw -> penalty winner
      return prevScore.penaltyWinner || null;
    }

    return {
      home: getWinner(tmpl.home),
      away: getWinner(tmpl.away),
    };
  }

  function getKoMatchLoser(matchId) {
    const teams = getKoMatchTeams(matchId);
    const score = STATE.koScores[matchId];
    if (!teams.home || !teams.away || !score) return null;

    const h = parseInt(score.home);
    const a = parseInt(score.away);
    if (isNaN(h) || isNaN(a)) return null;

    if (h > a) return teams.away;
    if (a > h) return teams.home;
    if (score.penaltyWinner) {
      return score.penaltyWinner === teams.home ? teams.away : teams.home;
    }
    return null;
  }

  function renderKnockoutBracket() {
    const container = $("#bracket-container");
    if (!container) return;

    const qualified = getQualifiedTeams();

    const rounds = [
      { key: "r32", label: t("roundOf32"), icon: "🏟️", matches: R32_TEMPLATE },
      { key: "r16", label: t("roundOf16"), icon: "⚡", matches: R16_TEMPLATE },
      { key: "qf", label: t("quarterFinals"), icon: "🔥", matches: QF_TEMPLATE },
      { key: "sf", label: t("semiFinals"), icon: "🌟", matches: SF_TEMPLATE },
      { key: "third", label: t("thirdPlace"), icon: "🥉", matches: [THIRD_PLACE_TEMPLATE] },
      { key: "final", label: t("final"), icon: "🏆", matches: [FINAL_TEMPLATE] },
    ];

    let html = "";

    rounds.forEach((round) => {
      html += `<div class="bracket-round" id="bracket-${round.key}">
        <div class="bracket-round-title" style="grid-column: 1 / -1;">
          <span class="round-icon">${round.icon === "🏆" ? `<img src="assets/trophy.svg" class="round-trophy-img" alt="">` : round.icon}</span> ${round.label}
        </div>`;

      round.matches.forEach((m) => {
        const teams = getKoMatchTeams(m.id);
        const score = STATE.koScores[m.id] || {};
        const homeTeam = teams.home ? TEAMS[teams.home] : null;
        const awayTeam = teams.away ? TEAMS[teams.away] : null;

        const hScore = score.home !== undefined ? score.home : "";
        const aScore = score.away !== undefined ? score.away : "";
        const hVal = parseInt(hScore);
        const aVal = parseInt(aScore);

        let homeClass = "";
        let awayClass = "";
        let hasWinner = false;

        if (!isNaN(hVal) && !isNaN(aVal)) {
          if (hVal > aVal) {
            homeClass = "winner";
            awayClass = "loser";
            hasWinner = true;
          } else if (aVal > hVal) {
            awayClass = "winner";
            homeClass = "loser";
            hasWinner = true;
          } else if (score.penaltyWinner) {
            hasWinner = true;
            if (score.penaltyWinner === teams.home) {
              homeClass = "winner";
              awayClass = "loser";
            } else {
              awayClass = "winner";
              homeClass = "loser";
            }
          }
        }

        const matchLabel = m.id.replace("_", " ");

        html += `<div class="ko-match ${hasWinner ? "has-winner" : ""}" data-ko-match="${m.id}">
          <div class="ko-match-label">${matchLabel}</div>
          <div class="ko-team ${homeClass} ${homeTeam ? "" : "empty"}" data-ko-match="${m.id}" data-side="home" data-team="${teams.home || ""}">
            <span class="team-flag">${teamFlagHtml(teams.home)}</span>
            <span class="team-name">${homeTeam ? teamName(teams.home) : "TBD"}</span>
            ${
              homeTeam
                ? `<input type="number" class="ko-score-input" data-ko-match="${m.id}" data-side="home"
                   value="${hScore}" min="0" max="20" inputmode="numeric" placeholder="-">`
                : ""
            }
          </div>
          <div class="ko-team ${awayClass} ${awayTeam ? "" : "empty"}" data-ko-match="${m.id}" data-side="away" data-team="${teams.away || ""}">
            <span class="team-flag">${teamFlagHtml(teams.away)}</span>
            <span class="team-name">${awayTeam ? teamName(teams.away) : "TBD"}</span>
            ${
              awayTeam
                ? `<input type="number" class="ko-score-input" data-ko-match="${m.id}" data-side="away"
                   value="${aScore}" min="0" max="20" inputmode="numeric" placeholder="-">`
                : ""
            }
          </div>
          ${
            score.penaltyWinner
              ? `<div class="ko-penalty-label">🎯 ${t("penalties")}: ${teamName(score.penaltyWinner)}</div>`
              : ""
          }
        </div>`;
      });

      html += "</div>";
    });

    container.innerHTML = html;

    // Check for champion
    checkChampion();
  }

  function checkChampion() {
    const finalTeams = getKoMatchTeams("FINAL");
    const finalScore = STATE.koScores["FINAL"];
    const reveal = $("#champion-reveal");

    if (!finalTeams.home || !finalTeams.away || !finalScore) {
      if (reveal) reveal.style.display = "none";
      return;
    }

    const h = parseInt(finalScore.home);
    const a = parseInt(finalScore.away);
    if (isNaN(h) || isNaN(a)) {
      if (reveal) reveal.style.display = "none";
      return;
    }

    let champion = null;
    if (h > a) champion = finalTeams.home;
    else if (a > h) champion = finalTeams.away;
    else if (finalScore.penaltyWinner) champion = finalScore.penaltyWinner;

    if (champion && reveal) {
      const team = TEAMS[champion];
      const teamDisplay = $("#champion-team");
      if (teamDisplay) {
        teamDisplay.innerHTML = `
          <span class="champion-flag">${teamFlagHtml(champion)}</span>
          <span class="champion-name">${teamName(champion)}</span>`;
      }
      reveal.style.display = "block";
      reveal.classList.add("scale-in");
      createConfetti();
    } else if (reveal) {
      reveal.style.display = "none";
    }
  }

  function createConfetti() {
    const container = $("#champion-confetti");
    if (!container) return;
    container.innerHTML = "";
    const colors = [
      "#d4af37",
      "#f0d060",
      "#00e5ff",
      "#ff1744",
      "#00e676",
      "#7c4dff",
      "#ff9100",
      "#ffffff",
    ];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.top = "-10px";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 2 + "s";
      piece.style.animationDuration = 2 + Math.random() * 3 + "s";
      const size = 4 + Math.random() * 8;
      piece.style.width = size + "px";
      piece.style.height = size + "px";
      container.appendChild(piece);
    }
  }

  // ═══════════════════════════════════════════════════════════
  // TEAM JOURNEY
  // ═══════════════════════════════════════════════════════════

  function renderJourneySelector() {
    const container = $("#journey-selector");
    if (!container) return;

    // Sort teams by group then alphabetically
    const sortedTeams = Object.values(TEAMS).sort((a, b) => {
      if (a.group !== b.group) return a.group.localeCompare(b.group);
      return a.name.en.localeCompare(b.name.en);
    });

    container.innerHTML = sortedTeams
      .map(
        (team) =>
          `<button class="journey-team-btn ${STATE.selectedJourneyTeam === team.id ? "selected" : ""}" data-journey-team="${team.id}">
          <span class="team-flag">${teamFlagHtml(team.id)}</span>
          <span class="team-name">${teamName(team.id)}</span>
        </button>`
      )
      .join("");
  }

  function renderJourneyPath(teamId) {
    STATE.selectedJourneyTeam = teamId;
    const container = $("#journey-path");
    if (!container) return;

    const team = TEAMS[teamId];
    if (!team) return;

    // Update selected state
    $$(".journey-team-btn").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.journeyTeam === teamId);
    });

    const groupId = team.group;
    const fixtures = generateGroupFixtures(groupId);

    let stages = [];

    // Group stage matches
    fixtures.forEach((f, i) => {
      const isHome = f.home === teamId;
      const opponentId = isHome ? f.away : f.home;
      const score = STATE.groupScores[f.id];
      let icon = "pending";
      let result = "";

      if (score && score.home !== "" && score.away !== "") {
        const h = parseInt(score.home);
        const a = parseInt(score.away);
        const teamGoals = isHome ? h : a;
        const oppGoals = isHome ? a : h;
        result = `${teamGoals} - ${oppGoals}`;

        if (teamGoals > oppGoals) icon = "win";
        else if (teamGoals < oppGoals) icon = "loss";
        else icon = "draw";
      }

      stages.push({
        label: `${t("group")} ${groupId} — ${t("matchday")} ${f.matchday}`,
        opponent: opponentId,
        score: result,
        icon,
        iconText: icon === "win" ? "✓" : icon === "loss" ? "✗" : icon === "draw" ? "=" : "?",
      });
    });

    // Knockout stages
    const koRounds = [
      { templates: R32_TEMPLATE, label: t("roundOf32") },
      { templates: R16_TEMPLATE, label: t("roundOf16") },
      { templates: QF_TEMPLATE, label: t("quarterFinals") },
      { templates: SF_TEMPLATE, label: t("semiFinals") },
      { templates: [THIRD_PLACE_TEMPLATE], label: t("thirdPlace") },
      { templates: [FINAL_TEMPLATE], label: t("final") },
    ];

    let teamStillIn = true;
    koRounds.forEach((round) => {
      if (!teamStillIn) return;

      round.templates.forEach((tmpl) => {
        const teams = getKoMatchTeams(tmpl.id);
        if (teams.home !== teamId && teams.away !== teamId) return;

        const isHome = teams.home === teamId;
        const opponentId = isHome ? teams.away : teams.home;
        const score = STATE.koScores[tmpl.id];
        let icon = "pending";
        let result = "";

        if (score && score.home !== "" && score.away !== "") {
          const h = parseInt(score.home);
          const a = parseInt(score.away);
          const teamGoals = isHome ? h : a;
          const oppGoals = isHome ? a : h;
          result = `${teamGoals} - ${oppGoals}`;

          let winner = null;
          if (h > a) winner = teams.home;
          else if (a > h) winner = teams.away;
          else if (score.penaltyWinner) winner = score.penaltyWinner;

          if (winner === teamId) {
            icon = "win";
          } else if (winner) {
            icon = "loss";
            teamStillIn = false;
          }

          if (score.penaltyWinner) {
            result += ` (${t("penalties")})`;
          }
        }

        stages.push({
          label: round.label,
          opponent: opponentId,
          score: result,
          icon,
          iconText: icon === "win" ? "✓" : icon === "loss" ? "✗" : "?",
        });
      });
    });

    // Render
    let html = `<div class="journey-card">
      <div class="journey-team-header">
        <span class="team-flag">${teamFlagHtml(teamId)}</span>
        <span class="team-name">${teamName(teamId)}</span>
        <span class="team-group">${t("group")} ${groupId}</span>
      </div>`;

    stages.forEach((stage) => {
      const opp = TEAMS[stage.opponent];
      html += `
      <div class="journey-stage">
        <div class="journey-stage-icon ${stage.icon}">
          ${stage.iconText}
        </div>
        <div class="journey-stage-info">
          <div class="journey-stage-label">${stage.label}</div>
          <div class="journey-stage-match">
            ${t("vs")} <span class="team-flag inline">${teamFlagHtml(stage.opponent)}</span> ${opp ? teamName(stage.opponent) : "TBD"}
          </div>
          ${stage.score ? `<div class="journey-stage-score">${stage.score}</div>` : ""}
        </div>
      </div>`;
    });

    // Final result badge
    const lastStage = stages[stages.length - 1];
    if (lastStage) {
      // Check if champion
      const finalTeams = getKoMatchTeams("FINAL");
      const finalScore = STATE.koScores["FINAL"];
      let champion = null;
      if (finalTeams.home && finalTeams.away && finalScore) {
        const h = parseInt(finalScore.home);
        const a = parseInt(finalScore.away);
        if (h > a) champion = finalTeams.home;
        else if (a > h) champion = finalTeams.away;
        else if (finalScore.penaltyWinner) champion = finalScore.penaltyWinner;
      }

      if (champion === teamId) {
        html += `<div class="journey-result-badge champion">🏆 ${t("champion")}!</div>`;
      } else if (lastStage.icon === "loss") {
        html += `<div class="journey-result-badge eliminated-at">❌ ${t("exitedAt")}: ${lastStage.label}</div>`;
      }
    }

    html += "</div>";
    container.innerHTML = html;
    container.style.display = "block";
    container.classList.add("slide-up");
    setTimeout(() => container.classList.remove("slide-up"), 400);
  }

  // ═══════════════════════════════════════════════════════════
  // SIMULATION ENGINE
  // ═══════════════════════════════════════════════════════════

  function simulateScore(homeId, awayId) {
    const home = TEAMS[homeId];
    const away = TEAMS[awayId];
    if (!home || !away) return { home: 0, away: 0 };

    const hStr = home.strength / 100;
    const aStr = away.strength / 100;

    // Expected goals based on strength
    const hExpected = 0.8 + hStr * 2.2;
    const aExpected = 0.8 + aStr * 2.2;

    // Poisson-like random goals
    function poissonRandom(lambda) {
      let L = Math.exp(-lambda);
      let k = 0;
      let p = 1;
      do {
        k++;
        p *= Math.random();
      } while (p > L);
      return k - 1;
    }

    return {
      home: Math.min(poissonRandom(hExpected), 8),
      away: Math.min(poissonRandom(aExpected), 8),
    };
  }

  function simulateAllGroups() {
    GROUP_LETTERS.forEach((g) => {
      const fixtures = generateGroupFixtures(g);
      fixtures.forEach((f) => {
        const result = simulateScore(f.home, f.away);
        STATE.groupScores[f.id] = {
          home: result.home.toString(),
          away: result.away.toString(),
        };
      });
    });

    renderGroupContent(STATE.currentGroup);
    updateGroupProgress();
    checkGroupsComplete();
    renderKnockoutBracket();
    saveState();
    showToast("⚡ " + t("groupStage") + " simulated!");
  }

  function simulateAllKnockout() {
    const allTemplates = [
      ...R32_TEMPLATE.map((m) => m.id),
      ...R16_TEMPLATE.map((m) => m.id),
      ...QF_TEMPLATE.map((m) => m.id),
      ...SF_TEMPLATE.map((m) => m.id),
      THIRD_PLACE_TEMPLATE.id,
      FINAL_TEMPLATE.id,
    ];

    allTemplates.forEach((matchId) => {
      const teams = getKoMatchTeams(matchId);
      if (!teams.home || !teams.away) return;
      if (STATE.koScores[matchId]) return; // Don't overwrite

      const result = simulateScore(teams.home, teams.away);
      STATE.koScores[matchId] = {
        home: result.home.toString(),
        away: result.away.toString(),
        penaltyWinner: null,
      };

      // Handle draws in knockout
      if (result.home === result.away) {
        // Random penalty winner
        STATE.koScores[matchId].penaltyWinner =
          Math.random() > 0.5 ? teams.home : teams.away;
      }
    });

    renderKnockoutBracket();
    saveState();
    showToast("⚡ " + t("knockout") + " simulated!");
  }

  function simulateAll() {
    simulateAllGroups();
    setTimeout(() => {
      simulateAllKnockout();
    }, 100);
  }

  // ═══════════════════════════════════════════════════════════
  // SHARING
  // ═══════════════════════════════════════════════════════════

  function openShareModal() {
    const modal = $("#share-modal");
    if (modal) modal.style.display = "flex";
  }

  function closeShareModal() {
    const modal = $("#share-modal");
    if (modal) modal.style.display = "none";
  }

  function shareWhatsApp() {
    const finalTeams = getKoMatchTeams("FINAL");
    let champion = "?";
    const finalScore = STATE.koScores["FINAL"];
    if (finalTeams.home && finalScore) {
      const h = parseInt(finalScore.home);
      const a = parseInt(finalScore.away);
      if (h > a) champion = teamName(finalTeams.home);
      else if (a > h) champion = teamName(finalTeams.away);
      else if (finalScore.penaltyWinner)
        champion = teamName(finalScore.penaltyWinner);
    }

    const text = encodeURIComponent(
      `🏆 ${t("siteTitle")}\n\n` +
        `I predict ${champion} will win the FIFA World Cup 2026! 🎯\n\n` +
        `Make your own predictions:\n${window.location.href}\n\n` +
        `Powered by Stradig Technology`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
    closeShareModal();
  }

  function shareFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
    closeShareModal();
  }

  function copyLink() {
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => {
        showToast("🔗 Link copied!");
        closeShareModal();
      })
      .catch(() => {
        showToast("❌ Could not copy link");
      });
  }

  // ─── TOAST ──────────────────────────────────────────────────
  function showToast(message) {
    const container = $("#toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3100);
  }

  // ═══════════════════════════════════════════════════════════
  // PENALTY MODAL
  // ═══════════════════════════════════════════════════════════

  function showPenaltyModal(matchId) {
    const teams = getKoMatchTeams(matchId);
    if (!teams.home || !teams.away) return;

    STATE.pendingPenalty = matchId;
    const modal = $("#penalty-modal");
    const choices = $("#penalty-choices");
    const desc = $("#penalty-desc");

    if (desc) {
      desc.textContent = `${t("penalties")} — ${teamName(teams.home)} ${t("vs")} ${teamName(teams.away)}`;
    }

    if (choices) {
      choices.innerHTML = `
        <button class="penalty-choice" data-penalty-winner="${teams.home}">
          <span class="team-flag">${teamFlagHtml(teams.home)}</span>
          <span class="team-name">${teamName(teams.home)}</span>
        </button>
        <button class="penalty-choice" data-penalty-winner="${teams.away}">
          <span class="team-flag">${teamFlagHtml(teams.away)}</span>
          <span class="team-name">${teamName(teams.away)}</span>
        </button>`;
    }

    if (modal) modal.style.display = "flex";
  }

  function closePenaltyModal() {
    const modal = $("#penalty-modal");
    if (modal) modal.style.display = "none";
    STATE.pendingPenalty = null;
  }

  // ═══════════════════════════════════════════════════════════
  // RESET
  // ═══════════════════════════════════════════════════════════

  function showResetModal() {
    const modal = $("#reset-modal");
    if (modal) modal.style.display = "flex";
  }

  function closeResetModal() {
    const modal = $("#reset-modal");
    if (modal) modal.style.display = "none";
  }

  function resetAll() {
    STATE.groupScores = {};
    STATE.koScores = {};
    saveState();
    renderGroupContent(STATE.currentGroup);
    updateGroupProgress();
    checkGroupsComplete();
    renderKnockoutBracket();
    closeResetModal();
    showToast("🔄 All predictions reset!");
  }

  // ═══════════════════════════════════════════════════════════
  // BRACKET IMAGE DOWNLOAD
  // ═══════════════════════════════════════════════════════════

  function generateBracketImage() {
    const scale = 2; // Support high-DPI retina display resolution
    const W = 1600, H = 1000;
    const MH = 48, MW = 140;
    const HEADER = 86, FOOTER = 76;
    const WORK = H - HEADER - FOOTER; // 838
    const SLOT = WORK / 8;            // ~104.75

    // Column x positions (left edge of each match box)
    const GX = {
      r32l: 70, r16l: 235, qfl: 400, sfl: 565,
      fin: Math.round((W - MW) / 2),  // 730
      sfr: W - 565 - MW,              // 895
      qfr: W - 400 - MW,              // 1060
      r16r: W - 235 - MW,             // 1225
      r32r: W - 70 - MW               // 1390
    };

    const canvas = document.createElement("canvas");
    canvas.width = W * scale; canvas.height = H * scale;
    const ctx = canvas.getContext("2d");

    // Scale context for HD resolution
    ctx.scale(scale, scale);

    // ─── BACKGROUND ────────────────────────────────────────────
    ctx.fillStyle = "#0b1424";
    ctx.fillRect(0, 0, W, H);
    // Horizontal field lines
    ctx.strokeStyle = "rgba(255,255,255,0.022)";
    ctx.lineWidth = 1;
    for (let y = HEADER; y < H - FOOTER; y += SLOT / 2) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // Center glow
    const cg = ctx.createRadialGradient(W/2, H/2, 60, W/2, H/2, 300);
    cg.addColorStop(0, "rgba(21, 101, 192, 0.12)");
    cg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H);

    // ─── HEADER ────────────────────────────────────────────────
    const hg = ctx.createLinearGradient(0, 0, 0, HEADER);
    hg.addColorStop(0, "rgba(184,148,31,0.25)");
    hg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = hg; ctx.fillRect(0, 0, W, HEADER);

    ctx.fillStyle = "#d4af37"; ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("FIFA WORLD CUP 2026\u2122 PREDICTOR", W/2, 40);
    ctx.fillStyle = "rgba(212,175,55,0.5)"; ctx.font = "13px Arial";
    ctx.fillText("Knockout Bracket Prediction", W/2, 60);
    ctx.strokeStyle = "rgba(212,175,55,0.3)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, HEADER-1); ctx.lineTo(W, HEADER-1); ctx.stroke();

    // ─── ROUND LABELS ──────────────────────────────────────────
    const labelData = [
      [GX.r32l, "ROUND OF 32"], [GX.r16l, "ROUND OF 16"],
      [GX.qfl, "QTR-FINAL"], [GX.sfl, "SEMI-FINAL"],
      [GX.fin, "FINAL"],
      [GX.sfr, "SEMI-FINAL"], [GX.qfr, "QTR-FINAL"],
      [GX.r16r, "ROUND OF 16"], [GX.r32r, "ROUND OF 32"],
    ];
    ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.font = "bold 7px Arial";
    labelData.forEach(([x, lbl]) => {
      ctx.textAlign = "center"; ctx.fillText(lbl, x + MW/2, HEADER - 14);
    });

    // ─── HELPERS ───────────────────────────────────────────────
    function slotY(i) { return HEADER + i * SLOT + (SLOT - MH) / 2; }

    function getWin(id) {
      const tm = getKoMatchTeams(id);
      const s = STATE.koScores[id] || {};
      if (s.home !== "" && s.home !== undefined && s.away !== "" && s.away !== undefined) {
        const h = parseInt(s.home), a = parseInt(s.away);
        if (!isNaN(h) && !isNaN(a)) {
          if (h > a) return tm.home;
          if (a > h) return tm.away;
          if (s.penaltyWinner) return s.penaltyWinner;
        }
      }
      return null;
    }

    function drawRow(teamId, scoreVal, x, y, rh, isWin) {
      const team = teamId ? TEAMS[teamId] : null;
      ctx.fillStyle = isWin ? "rgba(16, 89, 46, 0.85)" : (team ? "rgba(22, 34, 53, 0.95)" : "rgba(13, 20, 31, 0.6)");
      ctx.fillRect(x, y, MW, rh);
      ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 0.5;
      ctx.beginPath(); ctx.moveTo(x, y+rh); ctx.lineTo(x+MW, y+rh); ctx.stroke();
      const mid = y + rh * 0.67;
      if (!team) {
        ctx.font = `${rh*0.42}px Arial`; ctx.fillStyle = "#3a3a3a";
        ctx.textAlign = "left"; ctx.fillText("TBD", x+5, mid); return;
      }
      const img = flagImages[teamId];
      if (img && img.complete && img.naturalWidth !== 0) {
        ctx.drawImage(img, x + 3, y + Math.floor((rh - 11) / 2), 16, 11);
      } else {
        ctx.font = `${rh*0.72}px Arial`; ctx.fillStyle = "#fff";
        ctx.textAlign = "left"; ctx.fillText(team.flag, x+3, mid);
      }
      const nm = team.name.en.length > 11 ? team.name.en.slice(0,10)+"." : team.name.en;
      ctx.font = `${isWin?"bold ":""}${rh*0.4}px Arial`;
      ctx.fillStyle = isWin ? "#ffffff" : "#a0aec0";
      ctx.textAlign = "left"; ctx.fillText(nm, x + rh*0.88, mid);
      if (scoreVal !== undefined && scoreVal !== "") {
        ctx.font = `bold ${rh*0.52}px "Courier New"`;
        ctx.fillStyle = isWin ? "#ffd700" : "#a0aec0";
        ctx.textAlign = "right"; ctx.fillText(String(scoreVal), x+MW-4, mid);
      }
    }

    function drawCard(id, x, y) {
      const tm = getKoMatchTeams(id);
      const sc = STATE.koScores[id] || {};
      const info = KO_SCHEDULE.find(m => m.matchId === id);
      const win = getWin(id);
      const rh = MH / 2;
      if (info) {
        ctx.font = "7.5px Arial"; ctx.fillStyle = "rgba(255,255,255,0.28)";
        ctx.textAlign = "center";
        ctx.fillText(`M${info.matchNum} \u00b7 ${info.city}`, x + MW/2, y - 3);
      }
      drawRow(tm.home, sc.home, x, y, rh, win === tm.home && win !== null);
      drawRow(tm.away, sc.away, x, y+rh, rh, win === tm.away && win !== null);
      ctx.strokeStyle = win ? "rgba(212,175,55,0.45)" : "rgba(255,255,255,0.1)";
      ctx.lineWidth = 0.8; ctx.strokeRect(x, y, MW, MH);
      if (sc.penaltyWinner) {
        ctx.font = "bold 7px Arial"; ctx.fillStyle = "#ffc107";
        ctx.textAlign = "center"; ctx.fillText("(Pens)", x+MW/2, y+MH+8);
      }
    }

    const LC = "rgba(34, 197, 94, 0.45)";
    function connL(rX, y1, y2, lX, cy) {
      const mx = (rX + lX) / 2;
      ctx.strokeStyle = LC; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(rX, y1); ctx.lineTo(mx, y1);
      ctx.moveTo(rX, y2); ctx.lineTo(mx, y2);
      ctx.moveTo(mx, y1); ctx.lineTo(mx, y2);
      ctx.moveTo(mx, cy); ctx.lineTo(lX, cy);
      ctx.stroke();
    }
    function connR(lX, y1, y2, rX, cy) {
      const mx = (lX + rX) / 2;
      ctx.strokeStyle = LC; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(lX, y1); ctx.lineTo(mx, y1);
      ctx.moveTo(lX, y2); ctx.lineTo(mx, y2);
      ctx.moveTo(mx, y1); ctx.lineTo(mx, y2);
      ctx.moveTo(mx, cy); ctx.lineTo(rX, cy);
      ctx.stroke();
    }

    // ─── LEFT SIDE ─────────────────────────────────────────────
    const R32L = ["R32_1","R32_3","R32_2","R32_5","R32_4","R32_6","R32_7","R32_8"];
    const y32l = R32L.map((_, i) => slotY(i));
    R32L.forEach((id, i) => drawCard(id, GX.r32l, y32l[i]));

    const R16L = ["R16_1","R16_2","R16_3","R16_4"];
    const c16l = [[0,1],[2,3],[4,5],[6,7]].map(([a,b]) =>
      (y32l[a]+MH/2 + y32l[b]+MH/2) / 2);
    c16l.forEach((cy, i) => drawCard(R16L[i], GX.r16l, cy - MH/2));
    [[0,1],[2,3],[4,5],[6,7]].forEach(([a,b],i) =>
      connL(GX.r32l+MW, y32l[a]+MH/2, y32l[b]+MH/2, GX.r16l, c16l[i]));

    const cQfl = [[0,1],[2,3]].map(([a,b]) => (c16l[a]+c16l[b])/2);
    cQfl.forEach((cy, i) => drawCard(["QF_1","QF_2"][i], GX.qfl, cy - MH/2));
    [[0,1],[2,3]].forEach(([a,b],i) =>
      connL(GX.r16l+MW, c16l[a], c16l[b], GX.qfl, cQfl[i]));

    const cSfl = (cQfl[0]+cQfl[1])/2;
    drawCard("SF_1", GX.sfl, cSfl - MH/2);
    connL(GX.qfl+MW, cQfl[0], cQfl[1], GX.sfl, cSfl);

    // ─── RIGHT SIDE ────────────────────────────────────────────
    const R32R = ["R32_11","R32_12","R32_9","R32_10","R32_14","R32_16","R32_13","R32_15"];
    const y32r = R32R.map((_, i) => slotY(i));
    R32R.forEach((id, i) => drawCard(id, GX.r32r, y32r[i]));

    const R16R = ["R16_5","R16_6","R16_7","R16_8"];
    const c16r = [[0,1],[2,3],[4,5],[6,7]].map(([a,b]) =>
      (y32r[a]+MH/2 + y32r[b]+MH/2) / 2);
    c16r.forEach((cy, i) => drawCard(R16R[i], GX.r16r, cy - MH/2));
    [[0,1],[2,3],[4,5],[6,7]].forEach(([a,b],i) =>
      connR(GX.r32r, y32r[a]+MH/2, y32r[b]+MH/2, GX.r16r+MW, c16r[i]));

    const cQfr = [[0,1],[2,3]].map(([a,b]) => (c16r[a]+c16r[b])/2);
    cQfr.forEach((cy, i) => drawCard(["QF_3","QF_4"][i], GX.qfr, cy - MH/2));
    [[0,1],[2,3]].forEach(([a,b],i) =>
      connR(GX.r16r, c16r[a], c16r[b], GX.qfr+MW, cQfr[i]));

    const cSfr = (cQfr[0]+cQfr[1])/2;
    drawCard("SF_2", GX.sfr, cSfr - MH/2);
    connR(GX.qfr, cQfr[0], cQfr[1], GX.sfr+MW, cSfr);

    // ─── CENTER: FINAL ─────────────────────────────────────────
    const finY  = 528;
    const finCY = finY + MH / 2;
    const finLX = GX.fin, finRX = GX.fin + MW;

    // SF connectors to FINAL (gold color)
    ctx.strokeStyle = "rgba(212,175,55,0.55)"; ctx.lineWidth = 1.6;
    const gapLX = (GX.sfl + MW + finLX) / 2;
    const gapRX = (GX.sfr + finRX) / 2;
    ctx.beginPath();
    ctx.moveTo(GX.sfl+MW, cSfl); ctx.lineTo(gapLX, cSfl);
    ctx.lineTo(gapLX, finCY); ctx.lineTo(finLX, finCY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(GX.sfr, cSfr); ctx.lineTo(gapRX, cSfr);
    ctx.lineTo(gapRX, finCY); ctx.lineTo(finRX, finCY);
    ctx.stroke();

    // ─── CHAMPION PANEL (Trophy + Pill) ────────────────────────
    // Dark rounded rectangle behind trophy & pill
    ctx.fillStyle = "rgba(8, 15, 26, 0.45)";
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(W/2 - 90, 100, 180, 385, 12);
    } else {
      ctx.rect(W/2 - 90, 100, 180, 385);
    }
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Center World Cup Trophy Icon
    if (transparentTrophy && transparentTrophy.complete) {
      ctx.drawImage(transparentTrophy, W / 2 - 60, 115, 120, 270);
    } else if (trophyImage.complete && trophyImage.naturalWidth !== 0) {
      ctx.drawImage(trophyImage, W / 2 - 60, 115, 120, 270);
    } else {
      ctx.font = "80px Arial"; ctx.textAlign = "center";
      ctx.fillText("\uD83C\uDFC6", W / 2, 280);
    }

    // "Champion" label above the pill
    ctx.fillStyle = "#d4af37";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Champion", W/2, 412);

    // Champion Pill Box
    const champId  = getWin("FINAL");
    const champTeam = champId ? TEAMS[champId] : null;
    const pillX = W/2 - 65;
    const pillY = 428;
    const pillW = 130;
    const pillH = 30;

    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(pillX, pillY, pillW, pillH, 8);
    } else {
      ctx.rect(pillX, pillY, pillW, pillH);
    }
    ctx.fill();

    if (champTeam) {
      const img = flagImages[champId];
      if (img && img.complete && img.naturalWidth !== 0) {
        ctx.drawImage(img, pillX + 12, pillY + (pillH - 12)/2, 18, 12);
      }
      ctx.font = "bold 13px Arial";
      ctx.fillStyle = "#0b1424";
      ctx.textAlign = "left";
      ctx.fillText(champTeam.name.en, pillX + 38, pillY + pillH/2 + 4.5);
    } else {
      ctx.font = "10px Arial";
      ctx.fillStyle = "#0b1424";
      ctx.textAlign = "center";
      ctx.fillText("TBD", W/2, pillY + pillH/2 + 3.5);
    }

    // ─── FINAL SECTION ─────────────────────────────────────────
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.fillText("FINAL", W/2, 512);
    drawCard("FINAL", finLX, finY);

    // ─── BRONZE FINAL (3RD PLACE) SECTION ───────────────────────
    const t3Y = 666;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.fillText("BRONZE FINAL", W/2, 650);
    drawCard("3RD", finLX, t3Y);

    // Trophy SVG in header
    if (trophySvg.complete && trophySvg.naturalWidth !== 0) {
      ctx.drawImage(trophySvg, W - 110, 15, 40, 55);
    } else {
      ctx.font = "40px Arial"; ctx.textAlign = "center";
      ctx.fillText("\uD83C\uDFC6", W - 90, 55);
    }

    // ─── FOOTER ────────────────────────────────────────────────
    const fy = H - FOOTER;
    ctx.fillStyle = "rgba(0,0,0,0.82)"; ctx.fillRect(0, fy, W, FOOTER);
    ctx.strokeStyle = "rgba(212,175,55,0.28)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(W, fy); ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#d4af37"; ctx.font = "bold 13px Arial";
    ctx.fillText("FIFA World Cup 2026\u2122 Predictor", W/2, fy + 18);
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.font = "11px Arial";
    ctx.fillText("Designed & Developed by Mansib Ahsan  \u00b7  Powered by Stradig Technology", W/2, fy + 36);
    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.font = "10px Arial";
    ctx.fillText("\u00a9 2026 Stradig Technology. All rights reserved.  \u00b7  stradigtech.com", W/2, fy + 53);

    // Stradig wordmark (bottom-right)
    ctx.textAlign = "right"; ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.font = "bold 18px Arial"; ctx.fillText("STRADIG", W - 60, fy + 42);
    ctx.font = "bold 9px Arial"; ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillText("TECHNOLOGY", W - 60, fy + 54);

    // ─── DOWNLOAD ──────────────────────────────────────────────
    try {
      const a = document.createElement("a");
      a.download = "wc2026-bracket-prediction.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      showToast("📥 Bracket image downloaded!");
    } catch (e) {
      showToast("❌ Download failed. Please try again.");
    }
  }

  // ═══════════════════════════════════════════════════════════
  // EVENT BINDINGS
  // ═══════════════════════════════════════════════════════════

  function bindEvents() {
    // Navigation
    document.addEventListener("click", (e) => {
      const navBtn = e.target.closest(".nav-btn");
      if (navBtn) {
        navigateTo(navBtn.dataset.section);
        return;
      }

      // Group tabs
      const groupTab = e.target.closest(".group-tab");
      if (groupTab) {
        renderGroupContent(groupTab.dataset.group);
        return;
      }

      // Journey team selection
      const journeyBtn = e.target.closest(".journey-team-btn");
      if (journeyBtn) {
        renderJourneyPath(journeyBtn.dataset.journeyTeam);
        return;
      }

      // Penalty choice
      const penaltyChoice = e.target.closest(".penalty-choice");
      if (penaltyChoice && STATE.pendingPenalty) {
        const winner = penaltyChoice.dataset.penaltyWinner;
        if (!STATE.koScores[STATE.pendingPenalty]) {
          STATE.koScores[STATE.pendingPenalty] = {};
        }
        STATE.koScores[STATE.pendingPenalty].penaltyWinner = winner;
        saveState();
        renderKnockoutBracket();
        closePenaltyModal();
        return;
      }

      // Round label buttons (scroll to round)
      const roundBtn = e.target.closest(".round-label-btn");
      if (roundBtn) {
        $$(".round-label-btn").forEach((b) => b.classList.remove("active"));
        roundBtn.classList.add("active");
        const roundEl = $(`#bracket-${roundBtn.dataset.round}`);
        if (roundEl) {
          roundEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      // Schedule filter buttons
      const filterBtn = e.target.closest(".schedule-filter-btn");
      if (filterBtn) {
        $$(".schedule-filter-btn").forEach((b) => b.classList.remove("active"));
        filterBtn.classList.add("active");
        STATE.scheduleFilter = filterBtn.dataset.filter;
        renderSchedule();
        return;
      }
    });

    // Theme toggle
    const themeBtn = $("#btn-theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    // Language toggle
    const langBtn = $("#btn-lang-toggle");
    if (langBtn) langBtn.addEventListener("click", toggleLang);

    // Start predicting - navigate and scroll to group content
    const startBtn = $("#btn-start");
    if (startBtn) startBtn.addEventListener("click", () => {
      navigateTo("groups");
      // After section becomes visible, scroll to the match cards
      setTimeout(() => {
        const target = $("#group-content") || $("#group-tabs");
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY
                    - (parseInt(getComputedStyle(document.documentElement)
                        .getPropertyValue('--header-height')) || 60)
                    - (parseInt(getComputedStyle(document.documentElement)
                        .getPropertyValue('--nav-height')) || 56)
                    - 12;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }, 200);
    });

    // Simulate buttons
    const simHero = $("#btn-simulate-hero");
    if (simHero) simHero.addEventListener("click", simulateAll);

    const simGroups = $("#btn-simulate-groups");
    if (simGroups) simGroups.addEventListener("click", simulateAllGroups);

    const simKO = $("#btn-simulate-knockout");
    if (simKO) simKO.addEventListener("click", simulateAllKnockout);

    // Reset
    const resetBtn = $("#btn-reset-groups");
    if (resetBtn) resetBtn.addEventListener("click", showResetModal);

    const resetConfirm = $("#btn-reset-confirm");
    if (resetConfirm) resetConfirm.addEventListener("click", resetAll);

    const resetCancel = $("#btn-reset-cancel");
    if (resetCancel) resetCancel.addEventListener("click", closeResetModal);

    const resetOverlay = $("#reset-modal-overlay");
    if (resetOverlay) resetOverlay.addEventListener("click", closeResetModal);

    // Go to knockout
    const gotoKO = $("#btn-goto-knockout");
    if (gotoKO) gotoKO.addEventListener("click", () => navigateTo("bracket"));

    // Download bracket buttons
    const dlBracket = $("#btn-download-bracket");
    if (dlBracket) dlBracket.addEventListener("click", generateBracketImage);
    const dlChampion = $("#btn-download-champion");
    if (dlChampion) dlChampion.addEventListener("click", generateBracketImage);

    // Share
    const shareChampion = $("#btn-share-champion");
    if (shareChampion) shareChampion.addEventListener("click", openShareModal);

    const shareClose = $("#share-modal-close");
    if (shareClose) shareClose.addEventListener("click", closeShareModal);

    const shareOverlay = $("#share-modal-overlay");
    if (shareOverlay) shareOverlay.addEventListener("click", closeShareModal);

    const shareWA = $("#btn-share-wa");
    if (shareWA) shareWA.addEventListener("click", shareWhatsApp);

    const shareFB = $("#btn-share-fb");
    if (shareFB) shareFB.addEventListener("click", shareFacebook);

    const shareCopy = $("#btn-share-copy");
    if (shareCopy) shareCopy.addEventListener("click", copyLink);

    // Penalty modal
    const penaltyOverlay = $("#penalty-modal-overlay");
    if (penaltyOverlay)
      penaltyOverlay.addEventListener("click", closePenaltyModal);

    // Group score inputs - event delegation
    document.addEventListener("input", (e) => {
      if (e.target.classList.contains("score-input")) {
        handleGroupScoreInput(e.target);
      }
      if (e.target.classList.contains("ko-score-input")) {
        handleKoScoreInput(e.target);
      }
    });

    // Score input focus behavior
    document.addEventListener("focus", (e) => {
      if (
        e.target.classList.contains("score-input") ||
        e.target.classList.contains("ko-score-input")
      ) {
        e.target.select();
      }
    }, true);
  }

  function handleGroupScoreInput(input) {
    const matchId = input.dataset.match;
    const side = input.dataset.side;
    let value = input.value.trim();

    // Clamp value
    if (value !== "") {
      let num = parseInt(value);
      if (isNaN(num) || num < 0) num = 0;
      if (num > 20) num = 20;
      value = num.toString();
      input.value = value;
    }

    if (!STATE.groupScores[matchId]) {
      STATE.groupScores[matchId] = { home: "", away: "" };
    }
    STATE.groupScores[matchId][side] = value;

    // Update UI
    const card = input.closest(".match-card");
    if (card) {
      const score = STATE.groupScores[matchId];
      card.classList.toggle(
        "filled",
        score.home !== "" && score.away !== ""
      );
    }

    // Re-render standings for this group
    const groupContent = $("#group-content");
    if (groupContent) {
      const standingsContainer = groupContent.querySelector(".standings-container");
      if (standingsContainer) {
        const standings = calcGroupStandings(STATE.currentGroup);
        let standingsHtml = `
          <div class="standings-title">📋 ${t("group")} ${STATE.currentGroup} — ${t("points")}</div>
          <table class="standings-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${t("team")}</th>
                <th>${t("played")}</th>
                <th>${t("won")}</th>
                <th>${t("drawn")}</th>
                <th>${t("lost")}</th>
                <th>${t("goalDifference")}</th>
                <th>${t("points")}</th>
              </tr>
            </thead>
            <tbody>`;

        standings.forEach((row, i) => {
          const team = TEAMS[row.id];
          let rowClass = "";
          if (i < 2) rowClass = "qualified";
          else if (i === 2) rowClass = "third-qualified";
          else rowClass = "eliminated";

          standingsHtml += `
            <tr class="${rowClass}">
              <td>${i + 1}</td>
              <td>
                <div class="standings-team">
                  <span class="team-flag">${teamFlagHtml(row.id)}</span>
                  <span class="team-name">${teamName(row.id)}</span>
                </div>
              </td>
              <td>${row.p}</td>
              <td>${row.w}</td>
              <td>${row.d}</td>
              <td>${row.l}</td>
              <td>${row.gd > 0 ? "+" : ""}${row.gd}</td>
              <td>${row.pts}</td>
            </tr>`;
        });

        standingsHtml += "</tbody></table>";
        standingsContainer.innerHTML = standingsHtml;
      }
    }

    updateGroupProgress();
    checkGroupsComplete();
    saveState();
  }

  function handleKoScoreInput(input) {
    const matchId = input.dataset.koMatch;
    const side = input.dataset.side;
    let value = input.value.trim();

    if (value !== "") {
      let num = parseInt(value);
      if (isNaN(num) || num < 0) num = 0;
      if (num > 20) num = 20;
      value = num.toString();
      input.value = value;
    }

    if (!STATE.koScores[matchId]) {
      STATE.koScores[matchId] = { home: "", away: "", penaltyWinner: null };
    }
    STATE.koScores[matchId][side] = value;

    // Check for draw (need penalty)
    const score = STATE.koScores[matchId];
    if (score.home !== "" && score.away !== "") {
      const h = parseInt(score.home);
      const a = parseInt(score.away);
      if (!isNaN(h) && !isNaN(a) && h === a) {
        // It's a draw - need penalty winner
        score.penaltyWinner = null;
        showPenaltyModal(matchId);
      } else {
        score.penaltyWinner = null;
      }
    }

    saveState();

    // Re-render bracket to cascade winners
    // Small delay to allow input to finish
    clearTimeout(window._koRenderTimeout);
    window._koRenderTimeout = setTimeout(() => {
      renderKnockoutBracket();
    }, 300);
  }

  // ─── INIT ON DOM READY ──────────────────────────────────────
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
