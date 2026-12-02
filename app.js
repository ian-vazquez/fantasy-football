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

const POS_ORDER = ["QB", "RB", "WR", "TE"];

function board() {
  return {
    week: window.WEEK,
    players: window.PLAYERS,
    sources: window.SOURCES,
    positions: ["All", ...POS_ORDER],
    position: "All",
    verdict: "start",
    query: "",

    get updatedLabel() {
      const d = new Date(this.week.updated + "T12:00:00");
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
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
