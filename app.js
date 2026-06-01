const groups = [
  {
    id: "A",
    teams: [
      { name: "México", flagUrl: "https://flagcdn.com/w80/mx.png" },
      { name: "Sudáfrica", flagUrl: "https://flagcdn.com/w80/za.png" },
      { name: "Corea del Sur", flagUrl: "https://flagcdn.com/w80/kr.png" },
      { name: "Winner Playoff D", flagUrl: "https://flagcdn.com/w80/un.png" },
    ],
  },
  {
    id: "B",
    teams: [
      { name: "Canadá", flagUrl: "https://flagcdn.com/w80/ca.png" },
      { name: "Winner Playoff A", flagUrl: "https://flagcdn.com/w80/un.png" },
      { name: "Qatar", flagUrl: "https://flagcdn.com/w80/qa.png" },
      { name: "Suiza", flagUrl: "https://flagcdn.com/w80/ch.png" },
    ],
  },
  {
    id: "C",
    teams: [
      { name: "Brasil", flagUrl: "https://flagcdn.com/w80/br.png" },
      { name: "Marruecos", flagUrl: "https://flagcdn.com/w80/ma.png" },
      { name: "Haití", flagUrl: "https://flagcdn.com/w80/ht.png" },
      { name: "Escocia", flagUrl: "https://flagcdn.com/w80/gb-sct.png" },
    ],
  },
  {
    id: "D",
    teams: [
      { name: "USA", flagUrl: "https://flagcdn.com/w80/us.png" },
      { name: "Paraguay", flagUrl: "https://flagcdn.com/w80/py.png" },
      { name: "Australia", flagUrl: "https://flagcdn.com/w80/au.png" },
      { name: "Winner Playoff C", flagUrl: "https://flagcdn.com/w80/un.png" },
    ],
  },
  {
    id: "E",
    teams: [
      { name: "Alemania", flagUrl: "https://flagcdn.com/w80/de.png" },
      { name: "Curazao", flagUrl: "https://flagcdn.com/w80/cw.png" },
      { name: "Costa de Marfil", flagUrl: "https://flagcdn.com/w80/ci.png" },
      { name: "Ecuador", flagUrl: "https://flagcdn.com/w80/ec.png" },
    ],
  },
  {
    id: "F",
    teams: [
      { name: "Países Bajos", flagUrl: "https://flagcdn.com/w80/nl.png" },
      { name: "Japón", flagUrl: "https://flagcdn.com/w80/jp.png" },
      { name: "Winner Playoff B", flagUrl: "https://flagcdn.com/w80/un.png" },
      { name: "Túnez", flagUrl: "https://flagcdn.com/w80/tn.png" },
    ],
  },
  {
    id: "G",
    teams: [
      { name: "Bélgica", flagUrl: "https://flagcdn.com/w80/be.png" },
      { name: "Egipto", flagUrl: "https://flagcdn.com/w80/eg.png" },
      { name: "Irán", flagUrl: "https://flagcdn.com/w80/ir.png" },
      { name: "Nueva Zelanda", flagUrl: "https://flagcdn.com/w80/nz.png" },
    ],
  },
  {
    id: "H",
    teams: [
      { name: "España", flagUrl: "https://flagcdn.com/w80/es.png" },
      { name: "Cabo Verde", flagUrl: "https://flagcdn.com/w80/cv.png" },
      { name: "Arabia Saudita", flagUrl: "https://flagcdn.com/w80/sa.png" },
      { name: "Uruguay", flagUrl: "https://flagcdn.com/w80/uy.png" },
    ],
  },
  {
    id: "I",
    teams: [
      { name: "Francia", flagUrl: "https://flagcdn.com/w80/fr.png" },
      { name: "Senegal", flagUrl: "https://flagcdn.com/w80/sn.png" },
      { name: "Winner Playoff F2", flagUrl: "https://flagcdn.com/w80/un.png" },
      { name: "Noruega", flagUrl: "https://flagcdn.com/w80/no.png" },
    ],
  },
  {
    id: "J",
    teams: [
      { name: "Argentina", flagUrl: "https://flagcdn.com/w80/ar.png" },
      { name: "Argelia", flagUrl: "https://flagcdn.com/w80/dz.png" },
      { name: "Austria", flagUrl: "https://flagcdn.com/w80/at.png" },
      { name: "Jordania", flagUrl: "https://flagcdn.com/w80/jo.png" },
    ],
  },
  {
    id: "K",
    teams: [
      { name: "Portugal", flagUrl: "https://flagcdn.com/w80/pt.png" },
      { name: "Winner Playoff F1", flagUrl: "https://flagcdn.com/w80/un.png" },
      { name: "Uzbekistán", flagUrl: "https://flagcdn.com/w80/uz.png" },
      { name: "Colombia", flagUrl: "https://flagcdn.com/w80/co.png" },
    ],
  },
  {
    id: "L",
    teams: [
      { name: "Inglaterra", flagUrl: "https://flagcdn.com/w80/gb-eng.png" },
      { name: "Croacia", flagUrl: "https://flagcdn.com/w80/hr.png" },
      { name: "Ghana", flagUrl: "https://flagcdn.com/w80/gh.png" },
      { name: "Panamá", flagUrl: "https://flagcdn.com/w80/pa.png" },
    ],
  },
];

function generateMatchesForGroup(group) {
  const matches = [];
  let matchId = group.id.charCodeAt(0) * 100; // Ej: A=6500, B=6600
  const teams = group.teams;
  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      matches.push({
        id: matchId++,
        homeTeam: teams[i],
        awayTeam: teams[j],
        goals: [],
        homeScore: 0,
        awayScore: 0,
        played: false,
      });
    }
  }
  return matches;
}

let globalGroups = [];
let globalKnockouts = [];

// Iniciar aplicación
document.addEventListener("DOMContentLoaded", () => {
  const enterBtn = document.getElementById("btnEnterApp");

  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      localStorage.setItem("fixture_welcome_seen", "true");

      document.getElementById("welcomeScreen").style.display = "none";

      document.getElementById("appContent").style.display = "block";
    });
  }

  initApp();

  document.getElementById("goal-form").addEventListener("submit", function (e) {
    e.preventDefault();

    saveGoalFromForm(true);
  });
});

window.showAppToast = function (message, type = "error") {
  const allowedTypes = ["error", "success", "warning", "info"];
  const toastType = allowedTypes.includes(type) ? type : "error";
  let container = document.getElementById("app-toast-container");

  if (!container) {
    container = document.createElement("div");
    container.id = "app-toast-container";
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "true");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `app-toast ${toastType}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("is-leaving");
    toast.addEventListener("animationend", () => toast.remove(), {
      once: true,
    });
  }, 3000);
};

function parseGoalTime(timeString) {
  // Formatos: 12, 45:30, 90+2, 90+2:15
  let minute = 0;
  let second = 0;

  try {
    const parts = timeString.split(":");
    const timePart = parts[0]; // 12 o 45 o 90+2
    const secondPart = parts[1]; // 30 o 15 o undefined

    if (timePart.includes("+")) {
      const extra = timePart.split("+");
      minute = parseInt(extra[0]) + parseInt(extra[1]);
    } else {
      minute = parseInt(timePart);
    }

    if (secondPart) {
      second = parseInt(secondPart);
    }

    if (isNaN(minute) || isNaN(second)) throw new Error();
    if (minute > 130 || second > 59) {
      showAppToast(
        "Tiempo inválido. Minuto máximo: 130. Segundo máximo: 59.",
        "error",
      );
      return null;
    }

    return { minute, second };
  } catch (e) {
    showAppToast(
      "Formato de tiempo inválido. Usá: 12, 45:30, 90+2 o 90+2:15",
      "error",
    );
    return null;
  }
}

function calculateScores(match) {
  let homeScore = 0;
  let awayScore = 0;

  if (match.goals && match.goals.length > 0) {
    match.goals.forEach((goal) => {
      if (goal.team === "home") {
        if (goal.type === "Autogol") awayScore++;
        else homeScore++;
      } else {
        if (goal.type === "Autogol") homeScore++;
        else awayScore++;
      }
    });
  }

  match.homeScore = homeScore;
  match.awayScore = awayScore;

  // Si tiene goles, se considera jugado
  if (match.goals && match.goals.length > 0) {
    match.played = true;
  }
}

window.markMatchAsPlayed = function (matchId) {
  const openGroups = [];

  document.querySelectorAll(".group-content").forEach((el) => {
    if (el.style.display === "block") {
      openGroups.push(el.id.replace("group-content-", ""));
    }
  });

  let match = null;
  let isKnockout = false;

  for (const group of globalGroups) {
    match = group.matches.find((m) => m.id === matchId);
    if (match) break;
  }

  if (!match) {
    for (const stage of globalKnockouts) {
      match = stage.matches.find((m) => m.id === matchId);
      if (match) {
        isKnockout = true;
        break;
      }
    }
  }

  if (!match) return;

  match.played = true;

  calculateScores(match);

  if (isKnockout) {
    checkKnockoutAdvancement(match);
  } else {
    buildR32IfReady();
  }

  saveData({ groups: globalGroups, knockouts: globalKnockouts });

  renderGroups(globalGroups);
  renderKnockouts(globalKnockouts);

  openGroups.forEach((id) => {
    const el = document.getElementById(`group-content-${id}`);
    const btn = document.getElementById(`btn-toggle-${id}`);
    if (el && btn) {
      el.style.display = "block";
      btn.textContent = "Contraer";
    }
  });
};

function markMatchAsPlayed(matchId) {
  let match = null;
  let isKnockout = false;

  for (const group of globalGroups) {
    match = group.matches.find((m) => m.id === matchId);
    if (match) {
      match.played = true;

      // recalcular tabla del grupo
      calculateGroupStandings(group);

      break;
    }
  }

  if (!match) {
    for (const stage of globalKnockouts) {
      match = stage.matches.find((m) => m.id === matchId);
      if (match) {
        isKnockout = true;
        match.played = true;
        break;
      }
    }
  }

  if (!match) return;

  if (isKnockout) {
    checkKnockoutAdvancement(match);
  } else {
    buildR32IfReady();
  }

  saveData({ groups: globalGroups, knockouts: globalKnockouts });

  renderGroups(globalGroups);
  renderKnockouts(globalKnockouts);
}

function calculateGroupStandings(group) {
  const standings = {};

  group.teams.forEach((t) => {
    standings[t.name] = {
      team: t,
      pj: 0,
      g: 0,
      e: 0,
      p: 0,
      gf: 0,
      gc: 0,
      dg: 0,
      pts: 0,
    };
  });

  group.matches.forEach((match) => {
    // Cuenta jugado si played=true (0-0 incluido)
    // o si tiene goles (compatibilidad vieja)
    const wasPlayed =
      match.played === true || (match.goals && match.goals.length > 0);
    if (!wasPlayed) return;

    const home = standings[match.homeTeam.name];
    const away = standings[match.awayTeam.name];

    home.pj += 1;
    away.pj += 1;

    const hs = Number(match.homeScore) || 0;
    const as = Number(match.awayScore) || 0;

    home.gf += hs;
    home.gc += as;
    away.gf += as;
    away.gc += hs;

    home.dg = home.gf - home.gc;
    away.dg = away.gf - away.gc;

    if (hs > as) {
      home.g += 1;
      away.p += 1;
      home.pts += 3;
    } else if (hs < as) {
      away.g += 1;
      home.p += 1;
      away.pts += 3;
    } else {
      home.e += 1;
      away.e += 1;
      home.pts += 1;
      away.pts += 1;
    }
  });

  return Object.values(standings).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.dg !== a.dg) return b.dg - a.dg;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return a.team.name.localeCompare(b.team.name);
  });
}

function renderStandings(group) {
  const sorted = calculateGroupStandings(group);

  const table = document.createElement("table");
  table.className = "standings-table";
  table.innerHTML = `
        <thead>
            <tr>
                <th style="text-align: left;">Equipo</th>
                <th>PJ</th><th>GF</th><th>GC</th><th>DIF</th><th>PTS</th>
            </tr>
        </thead>
        <tbody>
            ${sorted
              .map(
                (s) => `
                <tr>
                    <td>
                        <div class="standings-team">
                            <img src="${s.team.flagUrl}" alt="${s.team.name}">
                            <span>${s.team.name}</span>
                        </div>
                    </td>
                    <td>${s.pj}</td>
                    <td>${s.gf}</td>
                    <td>${s.gc}</td>
                    <td>${s.dg > 0 ? "+" + s.dg : s.dg}</td>
                    <td><strong>${s.pts}</strong></td>
                </tr>
            `,
              )
              .join("")}
        </tbody>
    `;
  return table;
}

function legacyBuildR32ByRanking() {
  if (!globalKnockouts.length) return;

  const r32Matches = globalKnockouts[0].matches;

  // Resetear TODAS las fases
  globalKnockouts.forEach((stage) => {
    stage.matches.forEach((m) => {
      m.homeTeam = {
        name: "Por definir",
        flagUrl: "https://flagcdn.com/w80/un.png",
      };
      m.awayTeam = {
        name: "Por definir",
        flagUrl: "https://flagcdn.com/w80/un.png",
      };
      m.goals = [];
      m.homeScore = 0;
      m.awayScore = 0;
      m.winner = null;
    });
  });

  // 🔥 CORRECCIÓN REAL
  const allGroupsFinished = globalGroups.every((g) =>
    g.matches.every((m) => m.played === true),
  );

  if (!allGroupsFinished) {
    saveData({ groups: globalGroups, knockouts: globalKnockouts });
    return;
  }

  const qTeams = getQualifiedTeams();
  if (qTeams.length !== 32) {
    saveData({ groups: globalGroups, knockouts: globalKnockouts });
    return;
  }

  for (let i = 0; i < 16; i++) {
    r32Matches[i].homeTeam = qTeams[i];
    r32Matches[i].awayTeam = qTeams[31 - i];
  }

  saveData({ groups: globalGroups, knockouts: globalKnockouts });
}

function legacyCheckKnockoutAdvancement(match) {
  if (!match.stage || match.played !== true) return;

  const stages = ["R32", "R16", "QF", "SF", "FINAL"];
  const currentIdx = stages.indexOf(match.stage);
  if (currentIdx === -1) return;

  // Si no es la final y existe siguiente fase
  if (currentIdx < stages.length - 1) {
    const nextStageMatches = globalKnockouts[currentIdx + 1].matches;
    const nextMatchIdx = Math.floor(match.matchIndex / 2);
    const isHome = match.matchIndex % 2 === 0;

    // Si hay ganador (no empate)
    if (match.homeScore !== match.awayScore) {
      match.winner =
        match.homeScore > match.awayScore ? match.homeTeam : match.awayTeam;

      if (isHome) {
        nextStageMatches[nextMatchIdx].homeTeam = match.winner;
      } else {
        nextStageMatches[nextMatchIdx].awayTeam = match.winner;
      }
    } else {
      // Empate → no avanza nadie
      match.winner = null;

      if (isHome) {
        nextStageMatches[nextMatchIdx].homeTeam = {
          name: "Por definir",
          flagUrl: "https://flagcdn.com/w80/un.png",
        };
      } else {
        nextStageMatches[nextMatchIdx].awayTeam = {
          name: "Por definir",
          flagUrl: "https://flagcdn.com/w80/un.png",
        };
      }
    }
  }
}

function legacyRenderGroups(groups) {
  const container = document.getElementById("fixture-container");
  container.innerHTML = "";

  groups.forEach((group) => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "group-container";

    const header = document.createElement("div");
    header.className = "group-header";
    header.innerHTML = `
            <h2>GRUPO ${group.id}</h2>
            <button onclick="toggleGroup('${group.id}')" class="toggle-btn" id="btn-toggle-${group.id}">Expandir</button>
        `;

    const content = document.createElement("div");
    content.className = "group-content";
    content.id = `group-content-${group.id}`;
    content.style.display = "none";

    content.appendChild(renderStandings(group));

    group.matches.forEach((match) => {
      const card = document.createElement("div");
      card.className = "match-card";
      card.style.flexDirection = "column";
      card.style.alignItems = "stretch";

      const wasPlayed =
        match.played === true || (match.goals && match.goals.length > 0);
      const showMarkBtn =
        !wasPlayed &&
        (Number(match.homeScore) || 0) === 0 &&
        (Number(match.awayScore) || 0) === 0;

      card.innerHTML = `
                <div class="match-header">
                    <div class="team home">
                        <img src="${match.homeTeam.flagUrl}" alt="${match.homeTeam.name}" class="flag">
                        <span class="team-name">${match.homeTeam.name}</span>
                        <button onclick="openGoalModal(${match.id}, 'home')" class="add-goal-btn">+ Gol</button>
                    </div>

                    <div class="score-container">
                        <span class="score">${match.homeScore}</span>
                        <span class="separator">-</span>
                        <span class="score">${match.awayScore}</span>

                        ${
                          showMarkBtn
                            ? `
                            <button
                                onclick="markMatchAsPlayed(${match.id})"
                                style="margin-left:10px;background:#10b981;border:none;padding:4px 8px;border-radius:4px;color:white;cursor:pointer;"
                                title="Marcar partido jugado (0-0)">
                                ✓
                            </button>
                        `
                            : ""
                        }
                    </div>

                    <div class="team away">
                        <button onclick="openGoalModal(${match.id}, 'away')" class="add-goal-btn">+ Gol</button>
                        <span class="team-name">${match.awayTeam.name}</span>
                        <img src="${match.awayTeam.flagUrl}" alt="${match.awayTeam.name}" class="flag">
                    </div>
                </div>

                ${renderGoalsList(match)}
            `;

      content.appendChild(card);
    });

    groupDiv.appendChild(header);
    groupDiv.appendChild(content);
    container.appendChild(groupDiv);
  });
}

function legacyRenderKnockouts(knockouts) {
  const container = document.getElementById("knockout-container");
  if (!container) return;
  container.innerHTML = '<h2 class="knockout-header">FASE ELIMINATORIA</h2>';

  const stageNames = {
    R32: "16avos de Final",
    R16: "Octavos de Final",
    QF: "Cuartos de Final",
    SF: "Semifinales",
    FINAL: "Gran Final",
  };

  knockouts.forEach((stageData) => {
    const stageDiv = document.createElement("div");
    stageDiv.className = "knockout-stage group-container";

    const content = document.createElement("div");
    content.className = "group-content";

    const title = document.createElement("h3");
    title.innerHTML = `${stageNames[stageData.stage]} <br><span style="font-size: 1rem; color: #94a3b8;">↓</span>`;
    if (stageData.stage === "FINAL")
      title.innerHTML = stageNames[stageData.stage];
    content.appendChild(title);

    stageData.matches.forEach((match) => {
      const card = document.createElement("div");
      card.className = "match-card";
      card.style.flexDirection = "column";
      card.style.alignItems = "stretch";

      card.innerHTML = `
                <div class="match-header">
                    <div class="team home">
                        <img src="${match.homeTeam.flagUrl}" alt="${match.homeTeam.name}" class="flag">
                        <span class="team-name" style="${match.winner && match.winner.name === match.homeTeam.name ? "color:#fbbf24" : ""}">${match.homeTeam.name}</span>
                        <button onclick="openGoalModal(${match.id}, 'home')" class="add-goal-btn">+ Gol</button>
                    </div>
                    <div class="score-container">
                        <span class="score">${match.homeScore}</span>
                        <span class="separator">-</span>
                        <span class="score">${match.awayScore}</span>
                    </div>
                    <div class="team away">
                        <button onclick="openGoalModal(${match.id}, 'away')" class="add-goal-btn">+ Gol</button>
                        <span class="team-name" style="${match.winner && match.winner.name === match.awayTeam.name ? "color:#fbbf24" : ""}">${match.awayTeam.name}</span>
                        <img src="${match.awayTeam.flagUrl}" alt="${match.awayTeam.name}" class="flag">
                    </div>
                </div>
                ${renderGoalsList(match)}
            `;
      content.appendChild(card);
    });
    stageDiv.appendChild(content);
    container.appendChild(stageDiv);
  });
}

window.toggleGroup = function (groupId) {
  const content = document.getElementById(`group-content-${groupId}`);
  const btn = document.getElementById(`btn-toggle-${groupId}`);
  if (content.style.display === "none" || content.style.display === "") {
    content.style.display = "block";
    btn.textContent = "Contraer";
  } else {
    content.style.display = "none";
    btn.textContent = "Expandir";
  }
};

function renderGoalsList(match) {
  if (!match.goals || match.goals.length === 0) return "";

  // Add original index for deletion reference
  const goalsWithIndex = match.goals.map((g, idx) => ({
    ...g,
    originalIndex: idx,
  }));

  // Sort goals by time: minute then second
  const sortedGoals = goalsWithIndex.sort((a, b) => {
    if (a.minute === b.minute) return a.second - b.second;
    return a.minute - b.minute;
  });

  let goalsHtml = '<div class="goals-list">';
  sortedGoals.forEach((goal) => {
    const isHome = goal.team === "home";
    const teamName = isHome ? match.homeTeam.name : match.awayTeam.name;
    const timeStr = `${goal.minute}' ${goal.second.toString().padStart(2, "0")}''`;
    const typeStr =
      goal.type !== "Jugada" ? `<small>(${goal.type})</small>` : "";

    // Autogol shows up visually for the team that committed it, but counts for the other.
    goalsHtml += `
            <div class="goal-item">
                <span style="display: flex; gap: 0.5rem; align-items: center;">
                    ⚽ <strong>${goal.player}</strong> ${typeStr}
                    <button class="delete-goal-btn" onclick="deleteGoal(${match.id}, ${goal.originalIndex})" title="Eliminar gol">&times;</button>
                </span>
                <span>${teamName} - ${timeStr}</span>
            </div>
        `;
  });
  goalsHtml += "</div>";
  return goalsHtml;
}

// Lógica del Modal
window.openGoalModal = function (matchId, teamType) {
  document.getElementById("modal-match-id").value = matchId;
  document.getElementById("modal-team-type").value = teamType;

  document.getElementById("goal-form").reset();
  document.getElementById("goal-modal").classList.add("show");
};

window.closeGoalModal = function () {
  document.getElementById("goal-modal").classList.remove("show");
};

function saveGoalFromForm(shouldClose = true) {
  const matchId = parseInt(document.getElementById("modal-match-id").value);
  const teamType = document.getElementById("modal-team-type").value;
  const player = document.getElementById("goal-player").value.trim();
  const timeValue = document.getElementById("goal-time").value.trim();
  const type = document.getElementById("goal-type").value;

  if (!player) {
    showAppToast("Ingresá el nombre del jugador.", "warning");
    return;
  }

  const parsedTime = parseGoalTime(timeValue);
  if (!parsedTime) return;

  let match = null;
  let isKnockout = false;

  for (const group of globalGroups) {
    match = group.matches.find((m) => m.id === matchId);
    if (match) break;
  }

  if (!match) {
    for (const stage of globalKnockouts) {
      match = stage.matches.find((m) => m.id === matchId);
      if (match) {
        isKnockout = true;
        break;
      }
    }
  }

  if (!match) return;

  if (!match.goals) match.goals = [];

  match.goals.push({
    team: teamType,
    player: player,
    minute: parsedTime.minute,
    second: parsedTime.second,
    type: type,
  });

  // CLAVE
  match.played = true;

  calculateScores(match);

  if (isKnockout) {
    checkKnockoutAdvancement(match);
  } else {
    buildR32IfReady();
  }

  // Capturar grupos abiertos (evita que se cierre al renderizar)
  const expandedGroups = [];
  document.querySelectorAll(".group-content").forEach((el) => {
    if (el.style.display === "block") {
      expandedGroups.push(el.id.replace("group-content-", ""));
    }
  });

  saveData({ groups: globalGroups, knockouts: globalKnockouts });
  renderGroups(globalGroups);
  renderKnockouts(globalKnockouts);

  // Restaurar grupos abiertos
  expandedGroups.forEach((id) => {
    const el = document.getElementById(`group-content-${id}`);
    const btn = document.getElementById(`btn-toggle-${id}`);
    if (el && btn) {
      el.style.display = "block";
      btn.textContent = "Contraer";
    }
  });

  if (shouldClose) closeGoalModal();
}

window.deleteGoal = function (matchId, goalIndex) {
  let match = null;
  let isKnockout = false;

  for (const group of globalGroups) {
    match = group.matches.find((m) => m.id === matchId);
    if (match) break;
  }

  if (!match) {
    for (const stage of globalKnockouts) {
      match = stage.matches.find((m) => m.id === matchId);
      if (match) {
        isKnockout = true;
        break;
      }
    }
  }

  if (!match) return;

  if (!match.goals) match.goals = [];

  match.goals.splice(goalIndex, 1);
  calculateScores(match);

  // CLAVE
  match.played = match.goals.length > 0 ? true : false;

  if (isKnockout) {
    checkKnockoutAdvancement(match);
  } else {
    buildR32IfReady();
  }

  // Capturar grupos abiertos
  const expandedGroups = [];
  document.querySelectorAll(".group-content").forEach((el) => {
    if (el.style.display === "block") {
      expandedGroups.push(el.id.replace("group-content-", ""));
    }
  });

  saveData({ groups: globalGroups, knockouts: globalKnockouts });
  renderGroups(globalGroups);
  renderKnockouts(globalKnockouts);

  // Restaurar grupos abiertos
  expandedGroups.forEach((id) => {
    const el = document.getElementById(`group-content-${id}`);
    const btn = document.getElementById(`btn-toggle-${id}`);
    if (el && btn) {
      el.style.display = "block";
      btn.textContent = "Contraer";
    }
  });

  showAppToast("Gol eliminado correctamente", "success");
};

// Fixture oficial 2026. Esta capa reemplaza la generacion automatica inicial,
// pero conserva la estructura de partido que usa el modal de goles.
const STORAGE_VERSION = 2;
const STORAGE_KEY = "fixture_mundial_2026";
const UN_FLAG = "https://flagcdn.com/w80/un.png";

const TEAM_UPDATES = {
  A: [
    ["M\u00e9xico", "mx"],
    ["Sud\u00e1frica", "za"],
    ["Corea del Sur", "kr"],
    ["Chequia", "cz"],
  ],
  B: [
    ["Canad\u00e1", "ca"],
    ["Bosnia y Herzegovina", "ba"],
    ["Qatar", "qa"],
    ["Suiza", "ch"],
  ],
  C: [
    ["Brasil", "br"],
    ["Marruecos", "ma"],
    ["Hait\u00ed", "ht"],
    ["Escocia", "gb-sct"],
  ],
  D: [
    ["Estados Unidos", "us"],
    ["Paraguay", "py"],
    ["Australia", "au"],
    ["Turqu\u00eda", "tr"],
  ],
  E: [
    ["Alemania", "de"],
    ["Curazao", "cw"],
    ["Costa de Marfil", "ci"],
    ["Ecuador", "ec"],
  ],
  F: [
    ["Pa\u00edses Bajos", "nl"],
    ["Jap\u00f3n", "jp"],
    ["Suecia", "se"],
    ["T\u00fanez", "tn"],
  ],
  G: [
    ["B\u00e9lgica", "be"],
    ["Egipto", "eg"],
    ["Ir\u00e1n", "ir"],
    ["Nueva Zelanda", "nz"],
  ],
  H: [
    ["Espa\u00f1a", "es"],
    ["Cabo Verde", "cv"],
    ["Arabia Saud\u00ed", "sa"],
    ["Uruguay", "uy"],
  ],
  I: [
    ["Francia", "fr"],
    ["Senegal", "sn"],
    ["Irak", "iq"],
    ["Noruega", "no"],
  ],
  J: [
    ["Argentina", "ar"],
    ["Argelia", "dz"],
    ["Austria", "at"],
    ["Jordania", "jo"],
  ],
  K: [
    ["Portugal", "pt"],
    ["RD de Congo", "cd"],
    ["Uzbekist\u00e1n", "uz"],
    ["Colombia", "co"],
  ],
  L: [
    ["Inglaterra", "gb-eng"],
    ["Croacia", "hr"],
    ["Ghana", "gh"],
    ["Panam\u00e1", "pa"],
  ],
};

groups.forEach((group) => {
  group.teams = TEAM_UPDATES[group.id].map(([name, flagCode]) => ({
    name,
    flagUrl: `https://flagcdn.com/w80/${flagCode}.png`,
  }));
});

const OFFICIAL_GROUP_MATCH_SPECS = {
  A: [
    [
      "Jueves 11 de Junio",
      "16:00",
      "Estadio Ciudad de M\u00e9xico",
      "M\u00e9xico",
      "Sud\u00e1frica",
    ],
    [
      "Jueves 11 de Junio",
      "23:00",
      "Estadio Guadalajara",
      "Corea del Sur",
      "Chequia",
    ],
    [
      "Jueves 18 de Junio",
      "13:00",
      "Estadio Atlanta",
      "Chequia",
      "Sud\u00e1frica",
    ],
    [
      "Jueves 18 de Junio",
      "22:00",
      "Estadio Guadalajara",
      "M\u00e9xico",
      "Corea del Sur",
    ],
    [
      "Mi\u00e9rcoles 24 de Junio",
      "22:00",
      "Estadio Monterrey",
      "Sud\u00e1frica",
      "Corea del Sur",
    ],
    [
      "Mi\u00e9rcoles 24 de Junio",
      "22:00",
      "Estadio Ciudad de M\u00e9xico",
      "Chequia",
      "M\u00e9xico",
    ],
  ],
  B: [
    [
      "Viernes 12 de Junio",
      "16:00",
      "Estadio Toronto",
      "Canad\u00e1",
      "Bosnia y Herzegovina",
    ],
    [
      "S\u00e1bado 13 de Junio",
      "16:00",
      "Estadio Bah\u00eda de San Francisco",
      "Qatar",
      "Suiza",
    ],
    [
      "Jueves 18 de Junio",
      "16:00",
      "Estadio Los \u00c1ngeles",
      "Suiza",
      "Bosnia y Herzegovina",
    ],
    [
      "Jueves 18 de Junio",
      "19:00",
      "Estadio BC Place Vancouver",
      "Canad\u00e1",
      "Qatar",
    ],
    [
      "Mi\u00e9rcoles 24 de Junio",
      "16:00",
      "Estadio Seattle",
      "Bosnia y Herzegovina",
      "Qatar",
    ],
    [
      "Mi\u00e9rcoles 24 de Junio",
      "16:00",
      "Estadio BC Place Vancouver",
      "Suiza",
      "Canad\u00e1",
    ],
  ],
  C: [
    [
      "S\u00e1bado 13 de Junio",
      "19:00",
      "Estadio Nueva York / New Jersey",
      "Brasil",
      "Marruecos",
    ],
    [
      "S\u00e1bado 13 de Junio",
      "22:00",
      "Estadio Gillette",
      "Hait\u00ed",
      "Escocia",
    ],
    [
      "Viernes 19 de Junio",
      "19:00",
      "Estadio Gillette",
      "Escocia",
      "Marruecos",
    ],
    [
      "Viernes 19 de Junio",
      "22:00",
      "Estadio Filadelfia",
      "Brasil",
      "Hait\u00ed",
    ],
    [
      "Mi\u00e9rcoles 24 de Junio",
      "19:00",
      "Estadio Miami",
      "Escocia",
      "Brasil",
    ],
    [
      "Mi\u00e9rcoles 24 de Junio",
      "19:00",
      "Estadio Atlanta",
      "Marruecos",
      "Hait\u00ed",
    ],
  ],
  D: [
    [
      "Viernes 12 de Junio",
      "22:00",
      "Estadio Los \u00c1ngeles",
      "Estados Unidos",
      "Paraguay",
    ],
    [
      "Domingo 14 de Junio",
      "01:00",
      "Estadio BC Place Vancouver",
      "Australia",
      "Turqu\u00eda",
    ],
    [
      "Viernes 19 de Junio",
      "16:00",
      "Estadio Seattle",
      "Estados Unidos",
      "Australia",
    ],
    [
      "S\u00e1bado 20 de Junio",
      "00:00",
      "Estadio Bah\u00eda de San Francisco",
      "Turqu\u00eda",
      "Paraguay",
    ],
    [
      "Jueves 25 de Junio",
      "23:00",
      "Estadio Bah\u00eda de San Francisco",
      "Paraguay",
      "Australia",
    ],
    [
      "Jueves 25 de Junio",
      "23:00",
      "Estadio Los \u00c1ngeles",
      "Turqu\u00eda",
      "Estados Unidos",
    ],
  ],
  E: [
    ["Domingo 14 de Junio", "14:00", "Estadio Houston", "Alemania", "Curazao"],
    [
      "Domingo 14 de Junio",
      "20:00",
      "Estadio Filadelfia",
      "Costa de Marfil",
      "Ecuador",
    ],
    [
      "S\u00e1bado 20 de Junio",
      "17:00",
      "Estadio Toronto",
      "Alemania",
      "Costa de Marfil",
    ],
    [
      "S\u00e1bado 20 de Junio",
      "21:00",
      "Estadio Kansas City",
      "Ecuador",
      "Curazao",
    ],
    [
      "Jueves 25 de Junio",
      "17:00",
      "Estadio Filadelfia",
      "Curazao",
      "Costa de Marfil",
    ],
    [
      "Jueves 25 de Junio",
      "17:00",
      "Estadio Nueva York / New Jersey",
      "Ecuador",
      "Alemania",
    ],
  ],
  F: [
    [
      "Domingo 14 de Junio",
      "17:00",
      "Estadio Dallas",
      "Pa\u00edses Bajos",
      "Jap\u00f3n",
    ],
    [
      "Domingo 14 de Junio",
      "23:00",
      "Estadio Monterrey",
      "Suecia",
      "T\u00fanez",
    ],
    [
      "S\u00e1bado 20 de Junio",
      "14:00",
      "Estadio Houston",
      "Pa\u00edses Bajos",
      "Suecia",
    ],
    [
      "Domingo 21 de Junio",
      "01:00",
      "Estadio Monterrey",
      "T\u00fanez",
      "Jap\u00f3n",
    ],
    ["Jueves 25 de Junio", "20:00", "Estadio Dallas", "Jap\u00f3n", "Suecia"],
    [
      "Jueves 25 de Junio",
      "20:00",
      "Estadio Kansas City",
      "T\u00fanez",
      "Pa\u00edses Bajos",
    ],
  ],
  G: [
    ["Lunes 15 de Junio", "16:00", "Estadio Seattle", "B\u00e9lgica", "Egipto"],
    [
      "Lunes 15 de Junio",
      "22:00",
      "Estadio Los \u00c1ngeles",
      "Ir\u00e1n",
      "Nueva Zelanda",
    ],
    [
      "Domingo 21 de Junio",
      "16:00",
      "Estadio Los \u00c1ngeles",
      "B\u00e9lgica",
      "Ir\u00e1n",
    ],
    [
      "Domingo 21 de Junio",
      "22:00",
      "Estadio BC Place Vancouver",
      "Nueva Zelanda",
      "Egipto",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "00:00",
      "Estadio BC Place Vancouver",
      "Nueva Zelanda",
      "B\u00e9lgica",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "00:00",
      "Estadio Seattle",
      "Egipto",
      "Ir\u00e1n",
    ],
  ],
  H: [
    [
      "Lunes 15 de Junio",
      "13:00",
      "Estadio Atlanta",
      "Espa\u00f1a",
      "Cabo Verde",
    ],
    [
      "Lunes 15 de Junio",
      "19:00",
      "Estadio Miami",
      "Arabia Saud\u00ed",
      "Uruguay",
    ],
    [
      "Domingo 21 de Junio",
      "13:00",
      "Estadio Atlanta",
      "Espa\u00f1a",
      "Arabia Saud\u00ed",
    ],
    ["Domingo 21 de Junio", "19:00", "Estadio Miami", "Uruguay", "Cabo Verde"],
    [
      "Viernes 26 de Junio",
      "21:00",
      "Estadio Houston",
      "Cabo Verde",
      "Arabia Saud\u00ed",
    ],
    [
      "Viernes 26 de Junio",
      "21:00",
      "Estadio Guadalajara",
      "Uruguay",
      "Espa\u00f1a",
    ],
  ],
  I: [
    [
      "Martes 16 de Junio",
      "16:00",
      "Estadio Nueva York / New Jersey",
      "Francia",
      "Senegal",
    ],
    ["Martes 16 de Junio", "19:00", "Estadio Boston", "Irak", "Noruega"],
    ["Lunes 22 de Junio", "18:00", "Estadio Filadelfia", "Francia", "Irak"],
    [
      "Lunes 22 de Junio",
      "21:00",
      "Estadio Nueva York / New Jersey",
      "Noruega",
      "Senegal",
    ],
    ["Viernes 26 de Junio", "16:00", "Estadio Toronto", "Senegal", "Irak"],
    ["Viernes 26 de Junio", "16:00", "Estadio Boston", "Noruega", "Francia"],
  ],
  J: [
    [
      "Martes 16 de Junio",
      "22:00",
      "Estadio Kansas City",
      "Argentina",
      "Argelia",
    ],
    [
      "Mi\u00e9rcoles 17 de Junio",
      "01:00",
      "Estadio Bah\u00eda de San Francisco",
      "Austria",
      "Jordania",
    ],
    ["Lunes 22 de Junio", "14:00", "Estadio Dallas", "Argentina", "Austria"],
    [
      "Martes 23 de Junio",
      "00:00",
      "Estadio Bah\u00eda de San Francisco",
      "Jordania",
      "Argelia",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "23:00",
      "Estadio Kansas City",
      "Argelia",
      "Austria",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "23:00",
      "Estadio Dallas",
      "Jordania",
      "Argentina",
    ],
  ],
  K: [
    [
      "Mi\u00e9rcoles 17 de Junio",
      "14:00",
      "Estadio Houston",
      "Portugal",
      "RD de Congo",
    ],
    [
      "Mi\u00e9rcoles 17 de Junio",
      "23:00",
      "Estadio Ciudad de M\u00e9xico",
      "Uzbekist\u00e1n",
      "Colombia",
    ],
    [
      "Martes 23 de Junio",
      "14:00",
      "Estadio Houston",
      "Portugal",
      "Uzbekist\u00e1n",
    ],
    [
      "Martes 23 de Junio",
      "23:00",
      "Estadio Guadalajara",
      "Colombia",
      "RD de Congo",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "20:30",
      "Estadio Atlanta",
      "RD de Congo",
      "Uzbekist\u00e1n",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "20:30",
      "Estadio Miami",
      "Colombia",
      "Portugal",
    ],
  ],
  L: [
    [
      "Mi\u00e9rcoles 17 de Junio",
      "17:00",
      "Estadio Dallas",
      "Inglaterra",
      "Croacia",
    ],
    [
      "Mi\u00e9rcoles 17 de Junio",
      "20:00",
      "Estadio Toronto",
      "Ghana",
      "Panam\u00e1",
    ],
    ["Martes 23 de Junio", "17:00", "Estadio Boston", "Inglaterra", "Ghana"],
    [
      "Martes 23 de Junio",
      "20:00",
      "Estadio Toronto",
      "Panam\u00e1",
      "Croacia",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "18:00",
      "Estadio Filadelfia",
      "Croacia",
      "Ghana",
    ],
    [
      "S\u00e1bado 27 de Junio",
      "18:00",
      "Estadio Nueva York / New Jersey",
      "Panam\u00e1",
      "Inglaterra",
    ],
  ],
};

let officialMatchId = 1;
const OFFICIAL_GROUP_MATCHES = Object.fromEntries(
  Object.entries(OFFICIAL_GROUP_MATCH_SPECS).map(([groupId, specs]) => [
    groupId,
    specs.map(([dateLabel, time, stadium, homeName, awayName]) => {
      const group = groups.find((item) => item.id === groupId);
      return {
        id: officialMatchId++,
        group: groupId,
        dateLabel,
        time,
        stadium,
        homeTeam: group.teams.find((team) => team.name === homeName),
        awayTeam: group.teams.find((team) => team.name === awayName),
        goals: [],
        homeScore: 0,
        awayScore: 0,
        played: false,
      };
    }),
  ]),
);

const OFFICIAL_KNOCKOUT_SPECS = [
  ["R32", 73, "Domingo 28/06", "2A", "2B"],
  ["R32", 74, "Lunes 29/06", "1E", "3A/B/C/D/F"],
  ["R32", 75, "Lunes 29/06", "1F", "2C"],
  ["R32", 76, "Lunes 29/06", "1C", "2F"],
  ["R32", 77, "Martes 30/06", "1I", "3C/D/F/G/H"],
  ["R32", 78, "Martes 30/06", "2E", "2I"],
  ["R32", 79, "Martes 30/06", "1A", "3C/E/F/H"],
  ["R32", 80, "Mi\u00e9rcoles 01/07", "1L", "3E/H/I/K"],
  ["R32", 81, "Mi\u00e9rcoles 01/07", "1D", "3B/E/F/I/J"],
  ["R32", 82, "Mi\u00e9rcoles 01/07", "1G", "3A/E/H/I"],
  ["R32", 83, "Jueves 02/07", "2K", "2L"],
  ["R32", 84, "Jueves 02/07", "1H", "2J"],
  ["R32", 85, "Viernes 03/07", "1B", "3E/F/G/I/J"],
  ["R32", 86, "Viernes 03/07", "1J", "2H"],
  ["R32", 87, "Viernes 03/07", "1K", "3D/E/H/I/J"],
  ["R32", 88, "Viernes 03/07", "2D", "2G"],
  ["R16", 89, "S\u00e1bado 04/07", "Ganador 74", "Ganador 77"],
  ["R16", 90, "S\u00e1bado 04/07", "Ganador 73", "Ganador 75"],
  ["R16", 91, "Domingo 05/07", "Ganador 76", "Ganador 78"],
  ["R16", 92, "Domingo 05/07", "Ganador 79", "Ganador 80"],
  ["R16", 93, "Lunes 06/07", "Ganador 83", "Ganador 84"],
  ["R16", 94, "Lunes 06/07", "Ganador 81", "Ganador 82"],
  ["R16", 95, "Martes 07/07", "Ganador 86", "Ganador 88"],
  ["R16", 96, "Martes 07/07", "Ganador 85", "Ganador 87"],
  ["QF", 97, "Jueves 09/07", "Ganador 89", "Ganador 90"],
  ["QF", 98, "Viernes 10/07", "Ganador 93", "Ganador 94"],
  ["QF", 99, "S\u00e1bado 11/07", "Ganador 91", "Ganador 92"],
  ["QF", 100, "S\u00e1bado 11/07", "Ganador 95", "Ganador 96"],
  ["SF", 101, "Martes 14/07", "Ganador 97", "Ganador 98"],
  ["SF", 102, "Mi\u00e9rcoles 15/07", "Ganador 99", "Ganador 100"],
  ["THIRD", 103, "S\u00e1bado 18/07", "Perdedor 101", "Perdedor 102"],
  ["FINAL", 104, "Domingo 19/07", "Ganador 101", "Ganador 102"],
];

function createPlaceholder(label) {
  return { name: label, flagUrl: UN_FLAG, unresolved: true };
}

function parseKnockoutSource(label) {
  if (/^[12][A-L]$/.test(label)) {
    return {
      type: "group",
      position: Number(label[0]),
      groupId: label[1],
      label,
    };
  }
  if (/^3[A-L](\/[A-L])+$/.test(label)) {
    return { type: "third", groupIds: label.slice(1).split("/"), label };
  }
  const result = label.match(/^(Ganador|Perdedor) (\d+)$/);
  return {
    type: result[1] === "Ganador" ? "winner" : "loser",
    matchId: Number(result[2]),
    label,
  };
}

function generateEmptyKnockouts() {
  const stages = ["R32", "R16", "QF", "SF", "THIRD", "FINAL"];
  return stages.map((stage) => ({
    stage,
    matches: OFFICIAL_KNOCKOUT_SPECS.filter(
      ([specStage]) => specStage === stage,
    ).map(([specStage, id, dateLabel, homeLabel, awayLabel], matchIndex) => ({
      id,
      stage: specStage,
      matchIndex,
      dateLabel,
      time: "",
      stadium: "",
      homeSource: parseKnockoutSource(homeLabel),
      awaySource: parseKnockoutSource(awayLabel),
      homeTeam: createPlaceholder(homeLabel),
      awayTeam: createPlaceholder(awayLabel),
      goals: [],
      homeScore: 0,
      awayScore: 0,
      played: false,
      winner: null,
      loser: null,
    })),
  }));
}

function createInitialGroups() {
  return groups.map((group) => {
    const teams = group.teams.map((team) => ({ ...team }));
    return {
      id: group.id,
      teams,
      matches: OFFICIAL_GROUP_MATCHES[group.id].map((match) => ({
        ...match,
        homeTeam: teams.find((team) => team.name === match.homeTeam.name),
        awayTeam: teams.find((team) => team.name === match.awayTeam.name),
        goals: [],
      })),
    };
  });
}

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;
  try {
    const data = JSON.parse(saved);
    return data && data.version === STORAGE_VERSION ? data : null;
  } catch (error) {
    return null;
  }
}

function saveData(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...data, version: STORAGE_VERSION }),
  );
}

function initApp() {
  const savedData = loadData();
  globalGroups = savedData ? savedData.groups : createInitialGroups();
  globalKnockouts = savedData ? savedData.knockouts : generateEmptyKnockouts();

  globalGroups.forEach((group) =>
    group.matches.forEach((match) => {
      if (!match.goals) match.goals = [];
      if (typeof match.played === "undefined") match.played = false;
      calculateScores(match);
    }),
  );
  globalKnockouts.forEach((stage) =>
    stage.matches.forEach((match) => {
      if (!match.goals) match.goals = [];
      if (typeof match.played === "undefined") match.played = false;
      calculateScores(match);
      updateKnockoutResult(match);
    }),
  );

  buildR32IfReady();
  saveData({ groups: globalGroups, knockouts: globalKnockouts });
  renderGroups(globalGroups);
  renderKnockouts(globalKnockouts);
}

function allGroupMatchesPlayed() {
  return globalGroups.every((group) =>
    group.matches.every((match) => match.played === true),
  );
}

function getGroupStanding(groupId, position) {
  const group = globalGroups.find((item) => item.id === groupId);
  const standing = group && calculateGroupStandings(group)[position - 1];
  return standing ? standing.team : null;
}

function getBestThirds() {
  return globalGroups
    .map((group) => ({
      groupId: group.id,
      standing: calculateGroupStandings(group)[2],
    }))
    .filter((item) => item.standing)
    .sort((a, b) => {
      if (b.standing.pts !== a.standing.pts)
        return b.standing.pts - a.standing.pts;
      if (b.standing.dg !== a.standing.dg) return b.standing.dg - a.standing.dg;
      if (b.standing.gf !== a.standing.gf) return b.standing.gf - a.standing.gf;
      return a.groupId.localeCompare(b.groupId);
    })
    .slice(0, 8);
}

function assignThirdPlacedTeams() {
  const slots = OFFICIAL_KNOCKOUT_SPECS.slice(0, 16)
    .map((spec, index) => ({ index, source: parseKnockoutSource(spec[4]) }))
    .filter((slot) => slot.source.type === "third");
  const thirds = getBestThirds();
  const result = {};

  function assign(slotIndex, usedGroups) {
    if (slotIndex === slots.length) return true;
    const slot = slots[slotIndex];
    for (const third of thirds) {
      if (
        usedGroups.has(third.groupId) ||
        !slot.source.groupIds.includes(third.groupId)
      )
        continue;
      result[slot.index] = third.standing.team;
      usedGroups.add(third.groupId);
      if (assign(slotIndex + 1, usedGroups)) return true;
      usedGroups.delete(third.groupId);
      delete result[slot.index];
    }
    return false;
  }

  assign(0, new Set());
  return result;
}

function getKnockoutMatch(matchId) {
  for (const stage of globalKnockouts) {
    const match = stage.matches.find((item) => item.id === matchId);
    if (match) return match;
  }
  return null;
}

function resolveSource(source, thirdAssignments, r32Index) {
  if (source.type === "group")
    return getGroupStanding(source.groupId, source.position);
  if (source.type === "third") return thirdAssignments[r32Index] || null;
  const sourceMatch = getKnockoutMatch(source.matchId);
  return sourceMatch ? sourceMatch[source.type] : null;
}

function sameTeam(first, second) {
  return (
    first &&
    second &&
    first.name === second.name &&
    Boolean(first.unresolved) === Boolean(second.unresolved)
  );
}

function setKnockoutTeam(match, side, team, sourceLabel) {
  const nextTeam = team || createPlaceholder(sourceLabel);
  const key = `${side}Team`;
  if (sameTeam(match[key], nextTeam)) return;
  match[key] = nextTeam;
  match.goals = [];
  match.homeScore = 0;
  match.awayScore = 0;
  match.played = false;
  match.winner = null;
  match.loser = null;
}

function updateKnockoutResult(match) {
  if (!match.played || match.homeScore === match.awayScore) {
    match.winner = null;
    match.loser = null;
    return;
  }
  match.winner =
    match.homeScore > match.awayScore ? match.homeTeam : match.awayTeam;
  match.loser =
    match.homeScore > match.awayScore ? match.awayTeam : match.homeTeam;
}

function refreshKnockoutParticipants() {
  const canResolveGroups = allGroupMatchesPlayed();
  const thirdAssignments = canResolveGroups ? assignThirdPlacedTeams() : {};
  let r32Index = 0;
  globalKnockouts.forEach((stage) =>
    stage.matches.forEach((match) => {
      const index = stage.stage === "R32" ? r32Index++ : -1;
      const home =
        canResolveGroups ||
        (match.homeSource.type !== "group" && match.homeSource.type !== "third")
          ? resolveSource(match.homeSource, thirdAssignments, index)
          : null;
      const away =
        canResolveGroups ||
        (match.awaySource.type !== "group" && match.awaySource.type !== "third")
          ? resolveSource(match.awaySource, thirdAssignments, index)
          : null;
      setKnockoutTeam(match, "home", home, match.homeSource.label);
      setKnockoutTeam(match, "away", away, match.awaySource.label);
      updateKnockoutResult(match);
    }),
  );
}

function buildR32IfReady() {
  refreshKnockoutParticipants();
}

function checkKnockoutAdvancement(match) {
  updateKnockoutResult(match);
  refreshKnockoutParticipants();
}

function renderMatchMeta(match, includeNumber = false) {
  const number = includeNumber ? `<strong>PARTIDO ${match.id}</strong>` : "";
  const schedule = [match.dateLabel, match.time]
    .filter(Boolean)
    .join(" \u00b7 ");
  return `
        <div class="match-meta">
            <div>${[number, schedule].filter(Boolean).join(" \u00b7 ")}</div>
            ${match.stadium ? `<div class="match-stadium">${match.stadium}</div>` : ""}
        </div>
    `;
}

function renderGroups(groupsToRender) {
  const container = document.getElementById("fixture-container");
  container.innerHTML = "";
  groupsToRender.forEach((group) => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "group-container";
    groupDiv.innerHTML = `
            <div class="group-header">
                <h2>GRUPO ${group.id}</h2>
                <button onclick="toggleGroup('${group.id}')" class="toggle-btn" id="btn-toggle-${group.id}">Expandir</button>
            </div>
        `;
    const content = document.createElement("div");
    content.className = "group-content";
    content.id = `group-content-${group.id}`;
    content.style.display = "none";
    content.appendChild(renderStandings(group));
    group.matches.forEach((match) =>
      content.appendChild(renderMatchCard(match, false)),
    );
    groupDiv.appendChild(content);
    container.appendChild(groupDiv);
  });
}

function renderMatchCard(match, isKnockout) {
  const card = document.createElement("div");
  card.className = "match-card";
  card.style.flexDirection = "column";
  card.style.alignItems = "stretch";
  const wasPlayed =
    match.played === true || (match.goals && match.goals.length > 0);
  const showMarkBtn =
    !wasPlayed &&
    !isKnockout &&
    (Number(match.homeScore) || 0) === 0 &&
    (Number(match.awayScore) || 0) === 0;
  const homeDisabled = match.homeTeam.unresolved
    ? 'disabled title="Equipo todav\u00eda no resuelto"'
    : "";
  const awayDisabled = match.awayTeam.unresolved
    ? 'disabled title="Equipo todav\u00eda no resuelto"'
    : "";
  card.innerHTML = `
        ${renderMatchMeta(match, isKnockout)}
        <div class="match-header">
            <div class="team home">
                <img src="${match.homeTeam.flagUrl}" alt="${match.homeTeam.name}" class="flag">
                <span class="team-name">${match.homeTeam.name}</span>
                <button onclick="openGoalModal(${match.id}, 'home')" class="add-goal-btn" ${homeDisabled}>+ Gol</button>
            </div>
            <div class="score-container">
                <span class="score">${match.homeScore}</span>
                <span class="separator">-</span>
                <span class="score">${match.awayScore}</span>
                ${showMarkBtn ? `<button onclick="markMatchAsPlayed(${match.id})" class="mark-played-btn" title="Marcar partido jugado (0-0)">&#10003;</button>` : ""}
            </div>
            <div class="team away">
                <button onclick="openGoalModal(${match.id}, 'away')" class="add-goal-btn" ${awayDisabled}>+ Gol</button>
                <span class="team-name">${match.awayTeam.name}</span>
                <img src="${match.awayTeam.flagUrl}" alt="${match.awayTeam.name}" class="flag">
            </div>
        </div>
        ${renderGoalsList(match)}
    `;
  return card;
}

function renderKnockouts(knockouts) {
  const container = document.getElementById("knockout-container");
  if (!container) return;
  container.innerHTML = '<h2 class="knockout-header">FASE ELIMINATORIA</h2>';
  const stageNames = {
    R32: "16avos de Final",
    R16: "Octavos de Final",
    QF: "Cuartos de Final",
    SF: "Semifinales",
    THIRD: "Tercer Puesto",
    FINAL: "Gran Final",
  };
  knockouts.forEach((stageData) => {
    const stageDiv = document.createElement("div");
    stageDiv.className = "knockout-stage group-container";
    const content = document.createElement("div");
    content.className = "group-content";
    const title = document.createElement("h3");
    title.textContent = stageNames[stageData.stage];
    content.appendChild(title);
    stageData.matches.forEach((match) =>
      content.appendChild(renderMatchCard(match, true)),
    );
    stageDiv.appendChild(content);
    container.appendChild(stageDiv);
  });
}
