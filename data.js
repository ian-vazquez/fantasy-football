// Week 13 (2026 season) start/sit board.
// Compiled Dec 1, 2026 from published consensus (see SOURCES at bottom).
// Edit this file each week — the page renders entirely from it.

window.WEEK = {
  number: 13,
  season: 2026,
  updated: "2026-12-01",
};

// verdict: "start" | "sit"
// tier:    1 = lock it in, 2 = confident start, 3 = solid flex/streamer (for sits: 1 = bench firmly, 2 = lean sit)
window.PLAYERS = [
  // ---------- QB ----------
  {
    name: "Jayden Daniels", team: "WAS", pos: "QB", opp: "vs TEN",
    verdict: "start", tier: 1,
    headline: "Top-three upside against a leaky pass defense",
    note: "The consensus QB start of the week. Tennessee has given up the third-most fantasy points to quarterbacks, and Daniels' rushing floor keeps him safe even if the passing volume is modest.",
    tags: ["Smash matchup", "Rushing floor"],
  },
  {
    name: "Sam Darnold", team: "SEA", pos: "QB", opp: "vs DAL",
    verdict: "start", tier: 2,
    headline: "Monday night shootout setup",
    note: "Seattle's offense draws a Dallas defense that has struggled across the board. With JSN and Charbonnet both in good spots, Darnold is a strong one-week play.",
    tags: ["Primetime", "Stack candidate"],
  },
  {
    name: "Patrick Mahomes", team: "KC", pos: "QB", opp: "@ LAR",
    verdict: "sit", tier: 2,
    headline: "Ranked around QB14 against a stingy Rams unit",
    note: "The Rams have allowed a league-low 8.5 points per game to quarterbacks over the last three weeks. If you have Daniels or Darnold, start them over Mahomes.",
    tags: ["Tough matchup"],
  },
  {
    name: "Matthew Stafford", team: "LAR", pos: "QB", opp: "vs KC",
    verdict: "sit", tier: 1,
    headline: "Kansas City shuts down quarterbacks",
    note: "The Chiefs allow the third-fewest fantasy points to opposing QBs. Expect a lower-scoring game than the names suggest.",
    tags: ["Tough matchup"],
  },

  // ---------- RB ----------
  {
    name: "Jahmyr Gibbs", team: "DET", pos: "RB", opp: "@ ATL",
    verdict: "start", tier: 1,
    headline: "The RB1 on nearly every board",
    note: "Ranked first at running back by ESPN, Yahoo, FantasyPros and 4for4. FantasyPros grades him A+ and projects about 18 points in standard scoring.",
    tags: ["Consensus #1", "Every-down role"],
  },
  {
    name: "Bijan Robinson", team: "ATL", pos: "RB", opp: "vs DET",
    verdict: "start", tier: 1,
    headline: "A top-three back in a likely high-scoring game",
    note: "Sits right behind Gibbs on most lists. He's a weekly lock, and the Lions game should produce plenty of plays.",
    tags: ["Weekly lock"],
  },
  {
    name: "Christian McCaffrey", team: "SF", pos: "RB", opp: "",
    verdict: "start", tier: 1,
    headline: "Elite volume in the passing and running game",
    note: "A consensus top-five running back this week. Don't overthink it.",
    tags: ["Weekly lock"],
  },
  {
    name: "Bucky Irving", team: "TB", pos: "RB", opp: "",
    verdict: "start", tier: 2,
    headline: "Firmly in the RB1 conversation",
    note: "Ranked in the top five by most outlets. His work as a receiver keeps his floor high in PPR leagues.",
    tags: ["PPR boost"],
  },
  {
    name: "James Cook III", team: "BUF", pos: "RB", opp: "",
    verdict: "start", tier: 2,
    headline: "Touchdown upside in a top offense",
    note: "A consistent top-six ranking across outlets this week.",
    tags: ["TD upside"],
  },
  {
    name: "Zach Charbonnet", team: "SEA", pos: "RB", opp: "vs DAL",
    verdict: "start", tier: 3,
    headline: "Rotowire's boom pick of the week",
    note: "Dallas has allowed 17% more fantasy points to running backs than the league average. He's a strong RB2 or flex with upside on Monday night.",
    tags: ["Smash matchup", "Flex"],
  },
  {
    name: "Rhamondre Stevenson", team: "NE", pos: "RB", opp: "",
    verdict: "start", tier: 3,
    headline: "A dependable mid-tier flex",
    note: "He sits in the RB2 and flex range on several lists. His floor is steady even though his ceiling is limited.",
    tags: ["Flex"],
  },
  {
    name: "Kyle Monangai", team: "CHI", pos: "RB", opp: "@ JAX",
    verdict: "sit", tier: 1,
    headline: "Jacksonville takes away the run game",
    note: "The Jaguars have allowed 23% fewer fantasy points to running backs than average. There are better flex options on most rosters.",
    tags: ["Tough matchup"],
  },

  // ---------- WR ----------
  {
    name: "Jaxon Smith-Njigba", team: "SEA", pos: "WR", opp: "vs DAL",
    verdict: "start", tier: 1,
    headline: "WR1 on most boards for Monday night",
    note: "The consensus top receiver this week, with a favorable matchup against Dallas.",
    tags: ["Consensus #1", "Primetime"],
  },
  {
    name: "Ja'Marr Chase", team: "CIN", pos: "WR", opp: "",
    verdict: "start", tier: 1,
    headline: "Elite ceiling every week",
    note: "A top-three receiver on every list. Never sit him.",
    tags: ["Weekly lock"],
  },
  {
    name: "Amon-Ra St. Brown", team: "DET", pos: "WR", opp: "@ ATL",
    verdict: "start", tier: 1,
    headline: "Target hog in what should be a shootout",
    note: "He ranks top-four nearly everywhere, and the Lions–Falcons game is one of the week's best environments.",
    tags: ["Weekly lock", "PPR boost"],
  },
  {
    name: "CeeDee Lamb", team: "DAL", pos: "WR", opp: "@ SEA",
    verdict: "start", tier: 1,
    headline: "Volume will be there on Monday night",
    note: "A top-five consensus receiver. Dallas should need to throw to keep pace with Seattle.",
    tags: ["Primetime"],
  },
  {
    name: "Drake London", team: "ATL", pos: "WR", opp: "vs DET",
    verdict: "start", tier: 2,
    headline: "Top-10 receiver in a strong game environment",
    note: "Ranked in the top 10 by both Yahoo and ESPN.",
    tags: ["Shootout"],
  },
  {
    name: "Malik Nabers", team: "NYG", pos: "WR", opp: "",
    verdict: "start", tier: 2,
    headline: "Top-10 receiver locked into heavy targets",
    note: "Yahoo and ESPN both rank him in the top 10.",
    tags: ["Target share"],
  },
  {
    name: "DJ Moore", team: "", pos: "WR", opp: "vs NE",
    verdict: "start", tier: 3,
    headline: "New England is generous to receivers",
    note: "The Patriots have allowed the fourth-most fantasy points to opposing wide receivers, which makes Moore a strong WR2 or flex this week.",
    tags: ["Smash matchup", "Flex"],
  },
  {
    name: "Matthew Golden", team: "GB", pos: "WR", opp: "vs NO",
    verdict: "start", tier: 3,
    headline: "Upside play in Packers–Saints",
    note: "Highlighted as a value in the Green Bay–New Orleans game. Christian Watson also has upside in this one.",
    tags: ["Sleeper"],
  },
  {
    name: "Xavier Worthy", team: "KC", pos: "WR", opp: "@ LAR",
    verdict: "sit", tier: 2,
    headline: "The Rams defense limits the Chiefs' passing game",
    note: "The Rams have allowed a league-low 8.5 points per game to quarterbacks over the past three weeks, and that drags down Kansas City's pass catchers.",
    tags: ["Tough matchup", "Boom/bust"],
  },

  // ---------- TE ----------
  {
    name: "Kyle Pitts", team: "ATL", pos: "TE", opp: "vs DET",
    verdict: "start", tier: 2,
    headline: "Detroit is soft against tight ends",
    note: "The Lions have allowed the second-most fantasy points to opposing tight ends. This is one of Pitts' best spots of the season.",
    tags: ["Smash matchup"],
  },
  {
    name: "Tyler Higbee", team: "LAR", pos: "TE", opp: "vs KC",
    verdict: "start", tier: 3,
    headline: "Streaming option at a thin position",
    note: "He appears in the start pool of at least one major roundup. He's a reasonable streamer if your starter is out.",
    tags: ["Streamer"],
  },
  {
    name: "Harold Fannin Jr.", team: "CLE", pos: "TE", opp: "",
    verdict: "start", tier: 3,
    headline: "Deep-league streamer with a growing role",
    note: "Named as a start in one roundup. He's a dart throw for managers who need a tight end.",
    tags: ["Streamer", "Sleeper"],
  },
  {
    name: "Pat Freiermuth", team: "PIT", pos: "TE", opp: "",
    verdict: "sit", tier: 2,
    headline: "Too little volume to trust",
    note: "Listed as a sit this week. Pitts or a streamer is the better play.",
    tags: ["Low volume"],
  },
];

window.SOURCES = [
  { label: "Yahoo Sports — Start 'Em, Sit 'Em Week 13", url: "https://sports.yahoo.com/fantasy/articles/fantasy-football-start-em-sit-113053139.html" },
  { label: "RotoBaller — QB Start/Sit Week 13", url: "https://www.rotoballer.com/quarterback-qb-fantasy-football-start-em-sit-em-picks-for-week-13-2026/2008241" },
  { label: "RotoBaller — TE Start/Sit Week 13", url: "https://www.rotoballer.com/tight-end-te-fantasy-football-start-em-sit-em-picks-for-week-13-2026/2008265" },
  { label: "The Big Lead — Week 13 QB Start/Sit", url: "https://www.thebiglead.com/week-13-fantasy-football-qb-start-sit-jayden-daniels-sam-darnold-patrick-mahomes-matthew-stafford/" },
  { label: "DK Network — Start 'Em, Sit 'Em Week 13", url: "https://dknetwork.draftkings.com/2026/12/01/fantasy-football-start-em-sit-em-week-13-picks-2026/" },
  { label: "ESPN — Week 13 PPR Superflex Rankings", url: "https://www.espn.com/fantasy/football/story/_/id/50644681/fantasy-football-superflex-rankings-2026-qb-rb-wr-te" },
  { label: "FantasyPros — Week 13 RB Rankings", url: "https://www.fantasypros.com/nfl/rankings/rb.php" },
  { label: "Rotowire — Week 13 RB Rankings & Tiers", url: "https://www.rotowire.com/football/article/week-13-fantasy-football-running-back-rankings-happy-zach-charbonnet-boom-week-149557" },
  { label: "4for4 — Pat Mayo's Week 13 Rankings", url: "https://www.4for4.com/2026/w13/pat-mayos-week-13-fantasy-football-rankings-2026-stats-sits-sleepers-busts" },
  { label: "Yahoo Sports — Week 13 WR Rankings", url: "https://sports.yahoo.com/fantasy/articles/fantasy-football-wide-receiver-rankings-223419764.html" },
];
