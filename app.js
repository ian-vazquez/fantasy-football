const TIER_COPY = {
  start: {
    1: { title: "Locks", sub: "Start them in every format." },
    2: { title: "Confident starts", sub: "A strong role or a good matchup this week." },
    3: { title: "Flex & streamers", sub: "Matchup plays for your flex spot or bye-week holes." },
  },
  sit: {
    1: { title: "Bench them", sub: "Tough matchups. Start someone else if you can." },
    2: { title: "Lean sit", sub: "Bench them if you have a comparable option." },
  },
};

// Team colors: [primary, text color on primary]. Used to tint each player card.
const TEAM_COLORS = {
  ARI: ["#97233F", "#FFFFFF"], ATL: ["#A71930", "#FFFFFF"], BAL: ["#241773", "#FFFFFF"],
  BUF: ["#00338D", "#FFFFFF"], CAR: ["#0085CA", "#FFFFFF"], CHI: ["#0B162A", "#C83803"],
  CIN: ["#FB4F14", "#000000"], CLE: ["#311D00", "#FF3C00"], DAL: ["#003594", "#FFFFFF"],
  DEN: ["#FB4F14", "#002244"], DET: ["#0076B6", "#FFFFFF"], GB: ["#203731", "#FFB612"],
  HOU: ["#03202F", "#FFFFFF"], IND: ["#002C5F", "#FFFFFF"], JAX: ["#006778", "#D7A22A"],
  KC: ["#E31837", "#FFB81C"], LV: ["#000000", "#A5ACAF"], LAC: ["#0080C6", "#FFC20E"],
  LAR: ["#003594", "#FFD100"], MIA: ["#008E97", "#FFFFFF"], MIN: ["#4F2683", "#FFC62F"],
  NE: ["#002244", "#FFFFFF"], NO: ["#101820", "#D3BC8D"], NYG: ["#0B2265", "#FFFFFF"],
  NYJ: ["#125740", "#FFFFFF"], PHI: ["#004C54", "#FFFFFF"], PIT: ["#101820", "#FFB612"],
  SF: ["#AA0000", "#FFFFFF"], SEA: ["#002244", "#69BE28"], TB: ["#D50A0A", "#FFFFFF"],
  TEN: ["#0C2340", "#4B92DB"], WAS: ["#5A1414", "#FFB612"],
};

const POS_ORDER = ["QB", "RB", "WR", "TE"];

// Waiver tiers, by overall rating (highest first).
const WAIVER_TIERS = [
  { key: "must", min: 75, title: "Must add", sub: "Put in a real FAAB bid. These players can start for you through the playoffs." },
  { key: "strong", min: 60, title: "Strong adds", sub: "Worth a waiver claim if you have a hole at the position." },
  { key: "spec", min: 50, title: "Speculative stashes", sub: "Bench depth that pays off if an injury or role change breaks their way." },
  { key: "skip", min: 0, title: "Skip unless desperate", sub: "One-week streams at most. Don't spend FAAB on them." },
];

const TERM_LABEL = {
  ros: "Rest of season",
  short: "Short-term",
  stash: "Stash",
  skip: "One-week",
};

// Overall rating (20–100) from the three 1–5 attributes: role matters most.
function overall(p) {
  return Math.round(20 * (0.45 * p.role + 0.25 * p.sched + 0.3 * p.upside));
}

// 0–5 stars in half steps, e.g. 85 -> 4.5.
function starsFor(ovr) {
  return Math.round((ovr / 20) * 2) / 2;
}

function board() {
  return {
    view: location.hash === "#waivers" ? "waivers" : "board",
    week: window.WEEK,
    waiverWeek: window.WAIVER_WEEK,
    waiverSources: window.WAIVER_SOURCES,
    waivers: window.WAIVERS.map((p) => {
      const ovr = overall(p);
      return { ...p, ovr, stars: starsFor(ovr) };
    }),
    wPosition: "All",
    wQuery: "",
    players: window.PLAYERS,
    sources: window.SOURCES,
    positions: ["All", ...POS_ORDER],
    position: "All",
    verdict: "start",
    query: "",

    init() {
      window.addEventListener("hashchange", () => {
        this.view = location.hash === "#waivers" ? "waivers" : "board";
      });
    },

    setView(v) {
      this.view = v;
      history.replaceState(null, "", v === "waivers" ? "#waivers" : location.pathname + location.search);
      window.scrollTo({ top: 0 });
    },

    get updatedLabel() {
      const iso = this.view === "waivers" ? this.waiverWeek.updated : this.week.updated;
      const d = new Date(iso + "T12:00:00");
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    },

    // ---------- Waiver wire ----------

    // Best available at each position, for the waiver hero strip.
    get waiverPodium() {
      return POS_ORDER.map((pos) =>
        this.waivers.filter((p) => p.pos === pos).sort((a, b) => b.ovr - a.ovr)[0]
      ).filter(Boolean);
    },

    get waiverGroups() {
      const q = this.wQuery.trim().toLowerCase();
      const list = this.waivers
        .filter((p) =>
          (this.wPosition === "All" || p.pos === this.wPosition) &&
          (!q || p.name.toLowerCase().includes(q) || p.team.toLowerCase().includes(q))
        )
        .sort((a, b) => b.ovr - a.ovr || a.name.localeCompare(b.name));
      return WAIVER_TIERS.map((t, i) => {
        const max = i === 0 ? Infinity : WAIVER_TIERS[i - 1].min;
        return { ...t, players: list.filter((p) => p.ovr >= t.min && p.ovr < max) };
      }).filter((g) => g.players.length);
    },

    waiverCount(pos) {
      return this.waivers.filter((p) => pos === "All" || p.pos === pos).length;
    },

    // Fill amount (0, 0.5, 1) of star i (0-based).
    starFill(p, i) {
      return Math.max(0, Math.min(1, p.stars - i));
    },

    termLabel(p) {
      return TERM_LABEL[p.term];
    },

    attrs(p) {
      return [
        { key: "role", label: "Role", value: p.role },
        { key: "sched", label: "Sched", value: p.sched },
        { key: "upside", label: "Upside", value: p.upside },
      ];
    },

    resetWaivers() {
      this.wPosition = "All";
      this.wQuery = "";
    },

    // The top start at each position, for the hero strip.
    get podium() {
      return POS_ORDER.map((pos) =>
        this.players.find((p) => p.pos === pos && p.verdict === "start" && p.tier === 1) ||
        this.players.find((p) => p.pos === pos && p.verdict === "start")
      ).filter(Boolean);
    },

    get filtered() {
      const q = this.query.trim().toLowerCase();
      return this.players.filter((p) =>
        (this.position === "All" || p.pos === this.position) &&
        (this.verdict === "all" || p.verdict === this.verdict) &&
        (!q || p.name.toLowerCase().includes(q) || p.team.toLowerCase().includes(q))
      );
    },

    get groups() {
      const out = [];
      for (const v of ["start", "sit"]) {
        for (const tier of Object.keys(TIER_COPY[v])) {
          const players = this.filtered
            .filter((p) => p.verdict === v && String(p.tier) === tier)
            .sort((a, b) => POS_ORDER.indexOf(a.pos) - POS_ORDER.indexOf(b.pos));
          if (players.length) out.push({ key: `${v}-${tier}`, ...TIER_COPY[v][tier], players });
        }
      }
      return out;
    },

    countFor(pos) {
      return this.players.filter((p) =>
        (pos === "All" || p.pos === pos) &&
        (this.verdict === "all" || p.verdict === this.verdict)
      ).length;
    },

    teamStyle(p) {
      const c = TEAM_COLORS[p.team];
      return c ? `--team: ${c[0]}; --team-ink: ${c[1]}` : "";
    },

    matchLabel(p) {
      return [p.team, p.opp].filter(Boolean).join(" ") || "Matchup TBD";
    },

    reset() {
      this.position = "All";
      this.verdict = "start";
      this.query = "";
    },
  };
}
