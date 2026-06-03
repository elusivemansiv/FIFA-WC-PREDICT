// ═══════════════════════════════════════════════════════════════
// FIFA WORLD CUP 2026 — TOURNAMENT DATA
// All 48 teams · 12 Groups · Full Knockout Bracket Structure
// ═══════════════════════════════════════════════════════════════

const TOURNAMENT = {
  name: { en: "FIFA World Cup 2026™", bn: "ফিফা বিশ্বকাপ ২০২৬™" },
  startDate: "2026-06-11",
  endDate: "2026-07-19",
  hosts: ["USA", "CAN", "MEX"],
  totalTeams: 48,
  totalGroups: 12,
  totalMatches: 104,
};

// ─── TEAM DATABASE ───────────────────────────────────────────
// strength: 1-100 rating for simulation engine
const TEAMS = {
  // ── GROUP A ──
  MEX: { id:"MEX", name:{en:"Mexico",bn:"মেক্সিকো"}, flag:"🇲🇽", group:"A", strength:72, confederation:"CONCACAF", kit:{primary:"#006847",secondary:"#CE1126"} },
  KOR: { id:"KOR", name:{en:"South Korea",bn:"দক্ষিণ কোরিয়া"}, flag:"🇰🇷", group:"A", strength:70, confederation:"AFC", kit:{primary:"#C60C30",secondary:"#003478"} },
  RSA: { id:"RSA", name:{en:"South Africa",bn:"দক্ষিণ আফ্রিকা"}, flag:"🇿🇦", group:"A", strength:55, confederation:"CAF", kit:{primary:"#FFB81C",secondary:"#007749"} },
  CZE: { id:"CZE", name:{en:"Czechia",bn:"চেকিয়া"}, flag:"🇨🇿", group:"A", strength:65, confederation:"UEFA", kit:{primary:"#D7141A",secondary:"#11457E"} },
  // ── GROUP B ──
  CAN: { id:"CAN", name:{en:"Canada",bn:"কানাডা"}, flag:"🇨🇦", group:"B", strength:63, confederation:"CONCACAF", kit:{primary:"#FF0000",secondary:"#FFFFFF"} },
  SUI: { id:"SUI", name:{en:"Switzerland",bn:"সুইজারল্যান্ড"}, flag:"🇨🇭", group:"B", strength:74, confederation:"UEFA", kit:{primary:"#FF0000",secondary:"#FFFFFF"} },
  QAT: { id:"QAT", name:{en:"Qatar",bn:"কাতার"}, flag:"🇶🇦", group:"B", strength:52, confederation:"AFC", kit:{primary:"#8B1A1A",secondary:"#FFFFFF"} },
  BIH: { id:"BIH", name:{en:"Bosnia & Herzegovina",bn:"বসনিয়া ও হার্জেগোভিনা"}, flag:"🇧🇦", group:"B", strength:58, confederation:"UEFA", kit:{primary:"#002395",secondary:"#FDEF42"} },
  // ── GROUP C ──
  BRA: { id:"BRA", name:{en:"Brazil",bn:"ব্রাজিল"}, flag:"🇧🇷", group:"C", strength:92, confederation:"CONMEBOL", kit:{primary:"#FFDF00",secondary:"#009739"} },
  MAR: { id:"MAR", name:{en:"Morocco",bn:"মরক্কো"}, flag:"🇲🇦", group:"C", strength:75, confederation:"CAF", kit:{primary:"#C1272D",secondary:"#006233"} },
  SCO: { id:"SCO", name:{en:"Scotland",bn:"স্কটল্যান্ড"}, flag:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", group:"C", strength:60, confederation:"UEFA", kit:{primary:"#003399",secondary:"#FFFFFF"} },
  HAI: { id:"HAI", name:{en:"Haiti",bn:"হাইতি"}, flag:"🇭🇹", group:"C", strength:38, confederation:"CONCACAF", kit:{primary:"#00209F",secondary:"#D21034"} },
  // ── GROUP D ──
  USA: { id:"USA", name:{en:"United States",bn:"যুক্তরাষ্ট্র"}, flag:"🇺🇸", group:"D", strength:76, confederation:"CONCACAF", kit:{primary:"#002868",secondary:"#BF0A30"} },
  PAR: { id:"PAR", name:{en:"Paraguay",bn:"প্যারাগুয়ে"}, flag:"🇵🇾", group:"D", strength:60, confederation:"CONMEBOL", kit:{primary:"#D52B1E",secondary:"#FFFFFF"} },
  AUS: { id:"AUS", name:{en:"Australia",bn:"অস্ট্রেলিয়া"}, flag:"🇦🇺", group:"D", strength:64, confederation:"AFC", kit:{primary:"#FFCD00",secondary:"#00843D"} },
  TUR: { id:"TUR", name:{en:"Türkiye",bn:"তুরস্ক"}, flag:"🇹🇷", group:"D", strength:73, confederation:"UEFA", kit:{primary:"#E30A17",secondary:"#FFFFFF"} },
  // ── GROUP E ──
  GER: { id:"GER", name:{en:"Germany",bn:"জার্মানি"}, flag:"🇩🇪", group:"E", strength:85, confederation:"UEFA", kit:{primary:"#FFFFFF",secondary:"#000000"} },
  ECU: { id:"ECU", name:{en:"Ecuador",bn:"ইকুয়েডর"}, flag:"🇪🇨", group:"E", strength:68, confederation:"CONMEBOL", kit:{primary:"#FFD100",secondary:"#003DA5"} },
  CIV: { id:"CIV", name:{en:"Côte d'Ivoire",bn:"আইভরি কোস্ট"}, flag:"🇨🇮", group:"E", strength:62, confederation:"CAF", kit:{primary:"#F77F00",secondary:"#009E60"} },
  CUW: { id:"CUW", name:{en:"Curaçao",bn:"কুরাসাও"}, flag:"🇨🇼", group:"E", strength:35, confederation:"CONCACAF", kit:{primary:"#003DA5",secondary:"#FFD100"} },
  // ── GROUP F ──
  NED: { id:"NED", name:{en:"Netherlands",bn:"নেদারল্যান্ডস"}, flag:"🇳🇱", group:"F", strength:83, confederation:"UEFA", kit:{primary:"#FF6600",secondary:"#FFFFFF"} },
  JPN: { id:"JPN", name:{en:"Japan",bn:"জাপান"}, flag:"🇯🇵", group:"F", strength:76, confederation:"AFC", kit:{primary:"#003DA5",secondary:"#FFFFFF"} },
  TUN: { id:"TUN", name:{en:"Tunisia",bn:"তিউনিসিয়া"}, flag:"🇹🇳", group:"F", strength:58, confederation:"CAF", kit:{primary:"#E70013",secondary:"#FFFFFF"} },
  SWE: { id:"SWE", name:{en:"Sweden",bn:"সুইডেন"}, flag:"🇸🇪", group:"F", strength:68, confederation:"UEFA", kit:{primary:"#006AA7",secondary:"#FECC02"} },
  // ── GROUP G ──
  BEL: { id:"BEL", name:{en:"Belgium",bn:"বেলজিয়াম"}, flag:"🇧🇪", group:"G", strength:79, confederation:"UEFA", kit:{primary:"#E30613",secondary:"#000000"} },
  IRN: { id:"IRN", name:{en:"Iran",bn:"ইরান"}, flag:"🇮🇷", group:"G", strength:65, confederation:"AFC", kit:{primary:"#FFFFFF",secondary:"#DA0000"} },
  EGY: { id:"EGY", name:{en:"Egypt",bn:"মিশর"}, flag:"🇪🇬", group:"G", strength:60, confederation:"CAF", kit:{primary:"#C8102E",secondary:"#FFFFFF"} },
  NZL: { id:"NZL", name:{en:"New Zealand",bn:"নিউজিল্যান্ড"}, flag:"🇳🇿", group:"G", strength:42, confederation:"OFC", kit:{primary:"#FFFFFF",secondary:"#000000"} },
  // ── GROUP H ──
  ESP: { id:"ESP", name:{en:"Spain",bn:"স্পেন"}, flag:"🇪🇸", group:"H", strength:90, confederation:"UEFA", kit:{primary:"#AA151B",secondary:"#F1BF00"} },
  URU: { id:"URU", name:{en:"Uruguay",bn:"উরুগুয়ে"}, flag:"🇺🇾", group:"H", strength:78, confederation:"CONMEBOL", kit:{primary:"#5CBFEB",secondary:"#FFFFFF"} },
  KSA: { id:"KSA", name:{en:"Saudi Arabia",bn:"সৌদি আরব"}, flag:"🇸🇦", group:"H", strength:54, confederation:"AFC", kit:{primary:"#006C35",secondary:"#FFFFFF"} },
  CPV: { id:"CPV", name:{en:"Cape Verde",bn:"কেপ ভার্দে"}, flag:"🇨🇻", group:"H", strength:42, confederation:"CAF", kit:{primary:"#003DA5",secondary:"#CE1126"} },
  // ── GROUP I ──
  FRA: { id:"FRA", name:{en:"France",bn:"ফ্রান্স"}, flag:"🇫🇷", group:"I", strength:91, confederation:"UEFA", kit:{primary:"#002395",secondary:"#FFFFFF"} },
  SEN: { id:"SEN", name:{en:"Senegal",bn:"সেনেগাল"}, flag:"🇸🇳", group:"I", strength:72, confederation:"CAF", kit:{primary:"#FFFFFF",secondary:"#009639"} },
  NOR: { id:"NOR", name:{en:"Norway",bn:"নরওয়ে"}, flag:"🇳🇴", group:"I", strength:66, confederation:"UEFA", kit:{primary:"#BA0C2F",secondary:"#00205B"} },
  IRQ: { id:"IRQ", name:{en:"Iraq",bn:"ইরাক"}, flag:"🇮🇶", group:"I", strength:50, confederation:"AFC", kit:{primary:"#FFFFFF",secondary:"#007A3D"} },
  // ── GROUP J ──
  ARG: { id:"ARG", name:{en:"Argentina",bn:"আর্জেন্টিনা"}, flag:"🇦🇷", group:"J", strength:95, confederation:"CONMEBOL", kit:{primary:"#74ACDF",secondary:"#FFFFFF"} },
  AUT: { id:"AUT", name:{en:"Austria",bn:"অস্ট্রিয়া"}, flag:"🇦🇹", group:"J", strength:67, confederation:"UEFA", kit:{primary:"#ED2939",secondary:"#FFFFFF"} },
  ALG: { id:"ALG", name:{en:"Algeria",bn:"আলজেরিয়া"}, flag:"🇩🇿", group:"J", strength:60, confederation:"CAF", kit:{primary:"#006233",secondary:"#FFFFFF"} },
  JOR: { id:"JOR", name:{en:"Jordan",bn:"জর্ডান"}, flag:"🇯🇴", group:"J", strength:48, confederation:"AFC", kit:{primary:"#FFFFFF",secondary:"#CE1126"} },
  // ── GROUP K ──
  POR: { id:"POR", name:{en:"Portugal",bn:"পর্তুগাল"}, flag:"🇵🇹", group:"K", strength:88, confederation:"UEFA", kit:{primary:"#FF0000",secondary:"#006600"} },
  COL: { id:"COL", name:{en:"Colombia",bn:"কলম্বিয়া"}, flag:"🇨🇴", group:"K", strength:77, confederation:"CONMEBOL", kit:{primary:"#FCD116",secondary:"#003DA5"} },
  UZB: { id:"UZB", name:{en:"Uzbekistan",bn:"উজবেকিস্তান"}, flag:"🇺🇿", group:"K", strength:52, confederation:"AFC", kit:{primary:"#FFFFFF",secondary:"#1EB53A"} },
  COD: { id:"COD", name:{en:"DR Congo",bn:"ডিআর কঙ্গো"}, flag:"🇨🇩", group:"K", strength:50, confederation:"CAF", kit:{primary:"#007FFF",secondary:"#CE1021"} },
  // ── GROUP L ──
  ENG: { id:"ENG", name:{en:"England",bn:"ইংল্যান্ড"}, flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", group:"L", strength:87, confederation:"UEFA", kit:{primary:"#FFFFFF",secondary:"#CF081F"} },
  CRO: { id:"CRO", name:{en:"Croatia",bn:"ক্রোয়েশিয়া"}, flag:"🇭🇷", group:"L", strength:75, confederation:"UEFA", kit:{primary:"#FF0000",secondary:"#FFFFFF"} },
  PAN: { id:"PAN", name:{en:"Panama",bn:"পানামা"}, flag:"🇵🇦", group:"L", strength:48, confederation:"CONCACAF", kit:{primary:"#DA121A",secondary:"#FFFFFF"} },
  GHA: { id:"GHA", name:{en:"Ghana",bn:"ঘানা"}, flag:"🇬🇭", group:"L", strength:55, confederation:"CAF", kit:{primary:"#FFFFFF",secondary:"#006B3F"} },
};

// ─── GROUPS ──────────────────────────────────────────────────
// Teams listed in official draw order: Pot 1, Pot 2, Pot 3, Pot 4
const GROUPS = {
  A: ["MEX","KOR","RSA","CZE"],
  B: ["CAN","SUI","QAT","BIH"],
  C: ["HAI","SCO","BRA","MAR"],
  D: ["USA","TUR","PAR","AUS"],
  E: ["GER","CUW","CIV","ECU"],
  F: ["NED","JPN","SWE","TUN"],
  G: ["BEL","EGY","IRN","NZL"],
  H: ["KSA","URU","ESP","CPV"],
  I: ["FRA","SEN","IRQ","NOR"],
  J: ["ARG","ALG","AUT","JOR"],
  K: ["POR","COD","UZB","COL"],
  L: ["ENG","CRO","GHA","PAN"],
};

// Generate fixtures for a group following the official FIFA World Cup 2026 schedule
// Standard rotation for most groups. Special rotations for host-nation groups A, B, and D.
function generateGroupFixtures(groupId) {
  const t = GROUPS[groupId];
  
  if (groupId === "A") {
    // Mexico's Group A Rotation (MEX=t[0], KOR=t[1], RSA=t[2], CZE=t[3])
    // Official: MD1: MEX vs RSA, KOR vs CZE | MD2: CZE vs RSA, MEX vs KOR | MD3: CZE vs MEX, RSA vs KOR
    return [
      { id: "A1", group: "A", matchday: 1, home: t[0], away: t[2] }, // Mexico vs South Africa
      { id: "A2", group: "A", matchday: 1, home: t[1], away: t[3] }, // South Korea vs Czechia
      { id: "A3", group: "A", matchday: 2, home: t[3], away: t[2] }, // Czechia vs South Africa
      { id: "A4", group: "A", matchday: 2, home: t[0], away: t[1] }, // Mexico vs South Korea
      { id: "A5", group: "A", matchday: 3, home: t[3], away: t[0] }, // Czechia vs Mexico
      { id: "A6", group: "A", matchday: 3, home: t[2], away: t[1] }, // South Africa vs South Korea
    ];
  } else if (groupId === "B") {
    // Canada's Group B Rotation
    return [
      { id: "B1", group: "B", matchday: 1, home: t[0], away: t[3] }, // Canada vs Bosnia
      { id: "B2", group: "B", matchday: 1, home: t[2], away: t[1] }, // Qatar vs Switzerland
      { id: "B3", group: "B", matchday: 2, home: t[0], away: t[2] }, // Canada vs Qatar
      { id: "B4", group: "B", matchday: 2, home: t[1], away: t[3] }, // Switzerland vs Bosnia
      { id: "B5", group: "B", matchday: 3, home: t[1], away: t[0] }, // Switzerland vs Canada
      { id: "B6", group: "B", matchday: 3, home: t[3], away: t[2] }, // Bosnia vs Qatar
    ];
  } else if (groupId === "D") {
    // USA's Group D Rotation (USA=t[0], TUR=t[1], PAR=t[2], AUS=t[3])
    return [
      { id: "D1", group: "D", matchday: 1, home: t[0], away: t[2] }, // USA vs Paraguay
      { id: "D2", group: "D", matchday: 1, home: t[1], away: t[3] }, // Türkiye vs Australia
      { id: "D3", group: "D", matchday: 2, home: t[0], away: t[1] }, // USA vs Türkiye
      { id: "D4", group: "D", matchday: 2, home: t[2], away: t[3] }, // Paraguay vs Australia
      { id: "D5", group: "D", matchday: 3, home: t[0], away: t[3] }, // USA vs Australia
      { id: "D6", group: "D", matchday: 3, home: t[2], away: t[1] }, // Paraguay vs Türkiye
    ];
  } else {
    // Standard Rotation (Groups C, E, F, G, H, I, J, K, L)
    return [
      { id: `${groupId}1`, group: groupId, matchday: 1, home: t[0], away: t[1] }, // Team 1 vs Team 2
      { id: `${groupId}2`, group: groupId, matchday: 1, home: t[2], away: t[3] }, // Team 3 vs Team 4
      { id: `${groupId}3`, group: groupId, matchday: 2, home: t[0], away: t[2] }, // Team 1 vs Team 3
      { id: `${groupId}4`, group: groupId, matchday: 2, home: t[3], away: t[1] }, // Team 4 vs Team 2
      { id: `${groupId}5`, group: groupId, matchday: 3, home: t[3], away: t[0] }, // Team 4 vs Team 1
      { id: `${groupId}6`, group: groupId, matchday: 3, home: t[1], away: t[2] }, // Team 2 vs Team 3
    ];
  }
}

// ─── KNOCKOUT BRACKET STRUCTURE ──────────────────────────────
// Official FIFA World Cup 2026 bracket (Matches 73–104)
// Based on the FIFA tournament regulations and Wikipedia bracket.
// 3rd_N = Nth best third-place team (assigned dynamically after group stage)
//
// The bracket has TWO halves (Left/Right), each with 8 R32 matches → 4 R16 → 2 QF → 1 SF.
//
// ── LEFT HALF ──────────────────────────────────────────────────
// M73: 2A vs 2B          ┐
//                        ├─ M89 (R16) ─┐
// M75: 1E vs 3rd(ABCDF)  ┘              │
//                                       ├─ QF1 ─┐
// M74: 1C vs 2F          ┐              │       │
//                        ├─ M90 (R16) ─┘       │
// M77: 2E vs 2I          ┘                      │
//                                               ├─ SF1
// M76: 1F vs 2C          ┐                      │
//                        ├─ M91 (R16) ─┐       │
// M78: 1I vs 3rd(CDFGH)  ┘              │       │
//                                       ├─ QF2 ─┘
// M79: 1A vs 3rd(CEFHI)  ┐              │
//                        ├─ M92 (R16) ─┘
// M80: 1L vs 3rd(EHIJK)  ┘
//
// ── RIGHT HALF ─────────────────────────────────────────────────
// M83: 1H vs 2J          ┐
//                        ├─ M93 (R16) ─┐
// M84: 2K vs 2L          ┘              │
//                                       ├─ QF3 ─┐
// M81: 1G vs 3rd(AEHIJ)  ┐              │       │
//                        ├─ M94 (R16) ─┘       │
// M82: 1D vs 3rd(BEFIJ)  ┘                      │
//                                               ├─ SF2
// M86: 2D vs 2G          ┐                      │
//                        ├─ M95 (R16) ─┐       │
// M88: 1K vs 3rd(DEIJL)  ┘              │       │
//                                       ├─ QF4 ─┘
// M85: 1B vs 3rd(EFGIJ)  ┐              │
//                        ├─ M96 (R16) ─┘
// M87: 1J vs 2H          ┘

const R32_TEMPLATE = [
  // ── LEFT HALF ──
  { id:"R32_1",  home:"2A", away:"2B" },                 // M73
  { id:"R32_2",  home:"1C", away:"2F" },                 // M74
  { id:"R32_3",  home:"1E", away:"3rd_1" },              // M75  (3rd from A/B/C/D/F)
  { id:"R32_4",  home:"1F", away:"2C" },                 // M76
  { id:"R32_5",  home:"2E", away:"2I" },                 // M77
  { id:"R32_6",  home:"1I", away:"3rd_2" },              // M78  (3rd from C/D/F/G/H)
  { id:"R32_7",  home:"1A", away:"3rd_3" },              // M79  (3rd from C/E/F/H/I)
  { id:"R32_8",  home:"1L", away:"3rd_4" },              // M80  (3rd from E/H/I/J/K)
  // ── RIGHT HALF ──
  { id:"R32_9",  home:"1G", away:"3rd_5" },              // M81  (3rd from A/E/H/I/J)
  { id:"R32_10", home:"1D", away:"3rd_6" },              // M82  (3rd from B/E/F/I/J)
  { id:"R32_11", home:"1H", away:"2J" },                 // M83
  { id:"R32_12", home:"2K", away:"2L" },                 // M84
  { id:"R32_13", home:"1B", away:"3rd_7" },              // M85  (3rd from E/F/G/I/J)
  { id:"R32_14", home:"2D", away:"2G" },                 // M86
  { id:"R32_15", home:"1J", away:"2H" },                 // M87
  { id:"R32_16", home:"1K", away:"3rd_8" },              // M88  (3rd from D/E/I/J/L)
];

const R16_TEMPLATE = [
  // ── LEFT HALF ──
  { id:"R16_1", home:"R32_1",  away:"R32_3" },   // M89: W73 vs W75
  { id:"R16_2", home:"R32_2",  away:"R32_5" },   // M90: W74 vs W77
  { id:"R16_3", home:"R32_4",  away:"R32_6" },   // M91: W76 vs W78
  { id:"R16_4", home:"R32_7",  away:"R32_8" },   // M92: W79 vs W80
  // ── RIGHT HALF ──
  { id:"R16_5", home:"R32_11", away:"R32_12" },  // M93: W83 vs W84
  { id:"R16_6", home:"R32_9",  away:"R32_10" },  // M94: W81 vs W82
  { id:"R16_7", home:"R32_14", away:"R32_16" },  // M95: W86 vs W88
  { id:"R16_8", home:"R32_13", away:"R32_15" },  // M96: W85 vs W87
];

const QF_TEMPLATE = [
  { id:"QF_1", home:"R16_1", away:"R16_2" },   // QF1 (Left top)
  { id:"QF_2", home:"R16_3", away:"R16_4" },   // QF2 (Left bottom)
  { id:"QF_3", home:"R16_5", away:"R16_6" },   // QF3 (Right top)
  { id:"QF_4", home:"R16_7", away:"R16_8" },   // QF4 (Right bottom)
];

const SF_TEMPLATE = [
  { id:"SF_1", home:"QF_1", away:"QF_2" },     // SF1 (Left)
  { id:"SF_2", home:"QF_3", away:"QF_4" },     // SF2 (Right)
];

const THIRD_PLACE_TEMPLATE = { id:"3RD", home:"SF_1_loser", away:"SF_2_loser" };
const FINAL_TEMPLATE = { id:"FINAL", home:"SF_1", away:"SF_2" };

// ─── i18n TRANSLATIONS ──────────────────────────────────────
const LANG = {
  en: {
    siteTitle: "FIFA World Cup 2026™ Predictor",
    siteSubtitle: "Predict every match. Simulate the tournament. Share your bracket.",
    heroCountdown: "Tournament starts in",
    startPredicting: "Start Predicting",
    simulateAll: "Simulate All",
    resetAll: "Reset All",
    groupStage: "Group Stage",
    knockout: "Knockout Stage",
    roundOf32: "Round of 32",
    roundOf16: "Round of 16",
    quarterFinals: "Quarter-Finals",
    semiFinals: "Semi-Finals",
    thirdPlace: "3rd Place Play-off",
    final: "Final",
    champion: "Champion",
    yourChampion: "Your Predicted Champion",
    matchday: "Matchday",
    group: "Group",
    team: "Team",
    played: "P",
    won: "W",
    drawn: "D",
    lost: "L",
    goalsFor: "GF",
    goalsAgainst: "GA",
    goalDifference: "GD",
    points: "Pts",
    qualified: "Qualified",
    eliminated: "Eliminated",
    bestThird: "Best 3rd Place",
    thirdPlaceTeams: "3rd Place Teams",
    progress: "Progress",
    matchesCompleted: "matches predicted",
    selectScore: "Enter score",
    vs: "vs",
    extraTime: "Extra Time",
    penalties: "Penalties",
    penaltyWinner: "Penalty Winner",
    share: "Share Bracket",
    shareWhatsApp: "Share on WhatsApp",
    shareFacebook: "Share on Facebook",
    copyLink: "Copy Link",
    download: "Download Image",
    settings: "Settings",
    language: "Language",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
    reset: "Reset Predictions",
    resetConfirm: "Are you sure? This will clear all your predictions.",
    yes: "Yes",
    no: "No",
    cancel: "Cancel",
    close: "Close",
    poweredBy: "Powered by",
    designedBy: "Designed & Developed by",
    teamJourney: "Team Journey",
    selectTeam: "Select a team",
    journeyDesc: "See your predicted journey for any team",
    groupStageResult: "Group Stage",
    knockoutPath: "Knockout Path",
    exitedAt: "Exited at",
    prediction: "Prediction",
    completeBracket: "Complete your bracket to see the champion!",
    completeGroups: "Complete all group matches first",
    groupsComplete: "Group Stage Complete!",
    proceedToKnockout: "Proceed to Knockout Stage",
    matchOf: "of",
    day: "d",
    hour: "h",
    minute: "m",
    second: "s",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    and: "&",
    tournamentStarted: "The tournament has started! 🏆",
    footer_disclaimer: "This is a fan-made predictor tool. Not affiliated with FIFA.",
    navGroups: "Groups",
    navBracket: "Bracket",
    navJourney: "Journey",
    hero_cta_sub: "Predict all 104 matches of the first-ever 48-team World Cup",
    simulate_tooltip: "Auto-fill with AI-powered realistic predictions",
    thirdQualified: "Advances as best 3rd",
    thirdEliminated: "Does not advance",
    navSchedule: "Schedule",
    scheduleDesc: "Complete FIFA World Cup 2026 match schedule — all 104 games by date & venue",
  },
  bn: {
    siteTitle: "ফিফা বিশ্বকাপ ২০২৬™ প্রেডিক্টর",
    siteSubtitle: "প্রতিটি ম্যাচ প্রেডিক্ট করুন। টুর্নামেন্ট সিমুলেট করুন। আপনার ব্র্যাকেট শেয়ার করুন।",
    heroCountdown: "টুর্নামেন্ট শুরু হতে বাকি",
    startPredicting: "প্রেডিক্ট শুরু করুন",
    simulateAll: "সব সিমুলেট করুন",
    resetAll: "সব রিসেট করুন",
    groupStage: "গ্রুপ পর্ব",
    knockout: "নকআউট পর্ব",
    roundOf32: "৩২ দলের রাউন্ড",
    roundOf16: "১৬ দলের রাউন্ড",
    quarterFinals: "কোয়ার্টার ফাইনাল",
    semiFinals: "সেমি ফাইনাল",
    thirdPlace: "তৃতীয় স্থান নির্ধারণী",
    final: "ফাইনাল",
    champion: "চ্যাম্পিয়ন",
    yourChampion: "আপনার প্রেডিক্টেড চ্যাম্পিয়ন",
    matchday: "ম্যাচ ডে",
    group: "গ্রুপ",
    team: "দল",
    played: "খেলা",
    won: "জয়",
    drawn: "ড্র",
    lost: "হার",
    goalsFor: "পক্ষে",
    goalsAgainst: "বিপক্ষে",
    goalDifference: "ব্যবধান",
    points: "পয়েন্ট",
    qualified: "উত্তীর্ণ",
    eliminated: "বাদ পড়েছে",
    bestThird: "সেরা তৃতীয় স্থান",
    thirdPlaceTeams: "তৃতীয় স্থানের দল",
    progress: "অগ্রগতি",
    matchesCompleted: "ম্যাচ প্রেডিক্ট করা হয়েছে",
    selectScore: "স্কোর দিন",
    vs: "বনাম",
    extraTime: "অতিরিক্ত সময়",
    penalties: "পেনাল্টি",
    penaltyWinner: "পেনাল্টি বিজয়ী",
    share: "ব্র্যাকেট শেয়ার করুন",
    shareWhatsApp: "হোয়াটসঅ্যাপে শেয়ার করুন",
    shareFacebook: "ফেসবুকে শেয়ার করুন",
    copyLink: "লিংক কপি করুন",
    download: "ছবি ডাউনলোড করুন",
    settings: "সেটিংস",
    language: "ভাষা",
    theme: "থিম",
    dark: "ডার্ক",
    light: "লাইট",
    reset: "প্রেডিকশন রিসেট করুন",
    resetConfirm: "আপনি কি নিশ্চিত? এটি আপনার সব প্রেডিকশন মুছে ফেলবে।",
    yes: "হ্যাঁ",
    no: "না",
    cancel: "বাতিল",
    close: "বন্ধ করুন",
    poweredBy: "পাওয়ার্ড বাই",
    designedBy: "ডিজাইন ও ডেভেলপমেন্ট",
    teamJourney: "দলের যাত্রা",
    selectTeam: "একটি দল বাছাই করুন",
    journeyDesc: "যেকোনো দলের প্রেডিক্টেড যাত্রা দেখুন",
    groupStageResult: "গ্রুপ পর্ব",
    knockoutPath: "নকআউট পথ",
    exitedAt: "বিদায় নিয়েছে",
    prediction: "প্রেডিকশন",
    completeBracket: "চ্যাম্পিয়ন দেখতে ব্র্যাকেট সম্পূর্ণ করুন!",
    completeGroups: "আগে সব গ্রুপ ম্যাচ সম্পূর্ণ করুন",
    groupsComplete: "গ্রুপ পর্ব সম্পূর্ণ!",
    proceedToKnockout: "নকআউট পর্বে যান",
    matchOf: "এর মধ্যে",
    day: "দিন",
    hour: "ঘন্টা",
    minute: "মিনিট",
    second: "সেকেন্ড",
    days: "দিন",
    hours: "ঘণ্টা",
    minutes: "মিনিট",
    seconds: "সেকেন্ড",
    and: "ও",
    tournamentStarted: "টুর্নামেন্ট শুরু হয়ে গেছে! 🏆",
    footer_disclaimer: "এটি একটি ভক্ত-নির্মিত প্রেডিক্টর টুল। ফিফার সাথে সম্পর্কিত নয়।",
    navGroups: "গ্রুপ",
    navBracket: "ব্র্যাকেট",
    navJourney: "যাত্রা",
    hero_cta_sub: "প্রথমবারের মতো ৪৮ দলের বিশ্বকাপের সবগুলো ১০৪টি ম্যাচ প্রেডিক্ট করুন",
    simulate_tooltip: "AI-চালিত বাস্তবসম্মত প্রেডিকশন দিয়ে স্বয়ংক্রিয়ভাবে পূরণ করুন",
    thirdQualified: "সেরা তৃতীয় হিসেবে উত্তীর্ণ",
    thirdEliminated: "উত্তীর্ণ হয়নি",
    navSchedule: "সময়সূচি",
    scheduleDesc: "ফিফা বিশ্বকাপ ২০২৬-এর সম্পূর্ণ ম্যাচ সময়সূচি — তারিখ ও ভেন্যু অনুযায়ী সব ১০৪টি খেলা",
  },
};

// ─── HELPER: Get all group letters ──────────────────────────
const GROUP_LETTERS = Object.keys(GROUPS); // ["A","B",...,"L"]

// ─── OFFICIAL SCHEDULE DATA ──────────────────────────────────
// All group stage matches with date, venue, city info
// Dates as ISO strings (local time zone / match day)
const GROUP_SCHEDULE = [
  // ──────────────── JUNE 11 ────────────────
  { matchId:"A1", date:"2026-06-11", matchNum:1, venue:"Estadio Azteca", city:"Mexico City", country:"Mexico" },
  { matchId:"A2", date:"2026-06-11", matchNum:2, venue:"Estadio Akron", city:"Guadalajara", country:"Mexico" },
  // ──────────────── JUNE 12 ────────────────
  { matchId:"B1", date:"2026-06-12", matchNum:3, venue:"BMO Field", city:"Toronto", country:"Canada" },
  { matchId:"D1", date:"2026-06-12", matchNum:4, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  // ──────────────── JUNE 13 ────────────────
  { matchId:"C1", date:"2026-06-13", matchNum:5, venue:"Gillette Stadium", city:"Boston", country:"USA" },
  { matchId:"D2", date:"2026-06-13", matchNum:6, venue:"BC Place", city:"Vancouver", country:"Canada" },
  { matchId:"C2", date:"2026-06-13", matchNum:7, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"B2", date:"2026-06-13", matchNum:8, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  // ──────────────── JUNE 14 ────────────────
  { matchId:"E2", date:"2026-06-14", matchNum:9,  venue:"Lincoln Financial Field", city:"Philadelphia", country:"USA" },
  { matchId:"E1", date:"2026-06-14", matchNum:10, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"F1", date:"2026-06-14", matchNum:11, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"F2", date:"2026-06-14", matchNum:12, venue:"Estadio BBVA", city:"Monterrey", country:"Mexico" },
  // ──────────────── JUNE 15 ────────────────
  { matchId:"H1", date:"2026-06-15", matchNum:13, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  { matchId:"H2", date:"2026-06-15", matchNum:14, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
  { matchId:"G1", date:"2026-06-15", matchNum:15, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"G2", date:"2026-06-15", matchNum:16, venue:"Lumen Field", city:"Seattle", country:"USA" },
  // ──────────────── JUNE 16 ────────────────
  { matchId:"I1", date:"2026-06-16", matchNum:17, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"I2", date:"2026-06-16", matchNum:18, venue:"Gillette Stadium", city:"Boston", country:"USA" },
  { matchId:"J1", date:"2026-06-16", matchNum:19, venue:"Arrowhead Stadium", city:"Kansas City", country:"USA" },
  { matchId:"J2", date:"2026-06-16", matchNum:20, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  // ──────────────── JUNE 17 ────────────────
  { matchId:"L1", date:"2026-06-17", matchNum:21, venue:"BMO Field", city:"Toronto", country:"Canada" },
  { matchId:"L2", date:"2026-06-17", matchNum:22, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"K1", date:"2026-06-17", matchNum:23, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"K2", date:"2026-06-17", matchNum:24, venue:"Estadio Azteca", city:"Mexico City", country:"Mexico" },
  // ──────────────── JUNE 18 ────────────────
  { matchId:"A3", date:"2026-06-18", matchNum:25, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
  { matchId:"B4", date:"2026-06-18", matchNum:26, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"B3", date:"2026-06-18", matchNum:27, venue:"BC Place", city:"Vancouver", country:"Canada" },
  { matchId:"A4", date:"2026-06-18", matchNum:28, venue:"Estadio Akron", city:"Guadalajara", country:"Mexico" },
  // ──────────────── JUNE 19 ────────────────
  { matchId:"C3", date:"2026-06-19", matchNum:29, venue:"Lincoln Financial Field", city:"Philadelphia", country:"USA" },
  { matchId:"C4", date:"2026-06-19", matchNum:30, venue:"Gillette Stadium", city:"Boston", country:"USA" },
  { matchId:"D4", date:"2026-06-19", matchNum:31, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  { matchId:"D3", date:"2026-06-19", matchNum:32, venue:"Lumen Field", city:"Seattle", country:"USA" },
  // ──────────────── JUNE 20 ────────────────
  { matchId:"E3", date:"2026-06-20", matchNum:33, venue:"BMO Field", city:"Toronto", country:"Canada" },
  { matchId:"E4", date:"2026-06-20", matchNum:34, venue:"Arrowhead Stadium", city:"Kansas City", country:"USA" },
  { matchId:"F3", date:"2026-06-20", matchNum:35, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"F4", date:"2026-06-20", matchNum:36, venue:"Estadio BBVA", city:"Monterrey", country:"Mexico" },
  // ──────────────── JUNE 21 ────────────────
  { matchId:"H4", date:"2026-06-21", matchNum:37, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  { matchId:"H3", date:"2026-06-21", matchNum:38, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
  { matchId:"G3", date:"2026-06-21", matchNum:39, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"G4", date:"2026-06-21", matchNum:40, venue:"BC Place", city:"Vancouver", country:"Canada" },
  // ──────────────── JUNE 22 ────────────────
  { matchId:"I4", date:"2026-06-22", matchNum:41, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"I3", date:"2026-06-22", matchNum:42, venue:"Lincoln Financial Field", city:"Philadelphia", country:"USA" },
  { matchId:"J3", date:"2026-06-22", matchNum:43, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"J4", date:"2026-06-22", matchNum:44, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  // ──────────────── JUNE 23 ────────────────
  { matchId:"L3", date:"2026-06-23", matchNum:45, venue:"Gillette Stadium", city:"Boston", country:"USA" },
  { matchId:"L4", date:"2026-06-23", matchNum:46, venue:"Arrowhead Stadium", city:"Kansas City", country:"USA" },
  { matchId:"K3", date:"2026-06-23", matchNum:47, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"K4", date:"2026-06-23", matchNum:48, venue:"Estadio Akron", city:"Guadalajara", country:"Mexico" },
  // ──────────────── JUNE 24 ────────────────
  { matchId:"C6", date:"2026-06-24", matchNum:49, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  { matchId:"C5", date:"2026-06-24", matchNum:50, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
  { matchId:"B5", date:"2026-06-24", matchNum:51, venue:"BC Place", city:"Vancouver", country:"Canada" },
  { matchId:"B6", date:"2026-06-24", matchNum:52, venue:"Lumen Field", city:"Seattle", country:"USA" },
  { matchId:"A5", date:"2026-06-24", matchNum:53, venue:"Estadio Azteca", city:"Mexico City", country:"Mexico" },
  { matchId:"A6", date:"2026-06-24", matchNum:54, venue:"Estadio BBVA", city:"Monterrey", country:"Mexico" },
  // ──────────────── JUNE 25 ────────────────
  { matchId:"E6", date:"2026-06-25", matchNum:55, venue:"Lincoln Financial Field", city:"Philadelphia", country:"USA" },
  { matchId:"E5", date:"2026-06-25", matchNum:56, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"F6", date:"2026-06-25", matchNum:57, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"F5", date:"2026-06-25", matchNum:58, venue:"Arrowhead Stadium", city:"Kansas City", country:"USA" },
  { matchId:"D5", date:"2026-06-25", matchNum:59, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"D6", date:"2026-06-25", matchNum:60, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  // ──────────────── JUNE 26 ────────────────
  { matchId:"I5", date:"2026-06-26", matchNum:61, venue:"Gillette Stadium", city:"Boston", country:"USA" },
  { matchId:"I6", date:"2026-06-26", matchNum:62, venue:"BMO Field", city:"Toronto", country:"Canada" },
  { matchId:"G6", date:"2026-06-26", matchNum:63, venue:"Lumen Field", city:"Seattle", country:"USA" },
  { matchId:"G5", date:"2026-06-26", matchNum:64, venue:"BC Place", city:"Vancouver", country:"Canada" },
  { matchId:"H5", date:"2026-06-26", matchNum:65, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"H6", date:"2026-06-26", matchNum:66, venue:"Estadio Akron", city:"Guadalajara", country:"Mexico" },
  // ──────────────── JUNE 27 ────────────────
  { matchId:"L5", date:"2026-06-27", matchNum:67, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"L6", date:"2026-06-27", matchNum:68, venue:"Lincoln Financial Field", city:"Philadelphia", country:"USA" },
  { matchId:"J5", date:"2026-06-27", matchNum:69, venue:"Arrowhead Stadium", city:"Kansas City", country:"USA" },
  { matchId:"J6", date:"2026-06-27", matchNum:70, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"K5", date:"2026-06-27", matchNum:71, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  { matchId:"K6", date:"2026-06-27", matchNum:72, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
];

// ─── KNOCKOUT SCHEDULE DATA ──────────────────────────────────
const KO_SCHEDULE = [
  // Round of 32 (July 3-6)
  { matchId:"R32_1",  date:"2026-07-03", matchNum:73, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"R32_2",  date:"2026-07-03", matchNum:74, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"R32_3",  date:"2026-07-04", matchNum:75, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"R32_4",  date:"2026-07-04", matchNum:76, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  { matchId:"R32_5",  date:"2026-07-04", matchNum:77, venue:"Estadio Azteca", city:"Mexico City", country:"Mexico" },
  { matchId:"R32_6",  date:"2026-07-04", matchNum:78, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  { matchId:"R32_7",  date:"2026-07-05", matchNum:79, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"R32_8",  date:"2026-07-05", matchNum:80, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
  { matchId:"R32_9",  date:"2026-07-05", matchNum:81, venue:"BC Place", city:"Vancouver", country:"Canada" },
  { matchId:"R32_10", date:"2026-07-05", matchNum:82, venue:"BMO Field", city:"Toronto", country:"Canada" },
  { matchId:"R32_11", date:"2026-07-06", matchNum:83, venue:"Gillette Stadium", city:"Boston", country:"USA" },
  { matchId:"R32_12", date:"2026-07-06", matchNum:84, venue:"Lumen Field", city:"Seattle", country:"USA" },
  { matchId:"R32_13", date:"2026-07-06", matchNum:85, venue:"Lincoln Financial Field", city:"Philadelphia", country:"USA" },
  { matchId:"R32_14", date:"2026-07-06", matchNum:86, venue:"Arrowhead Stadium", city:"Kansas City", country:"USA" },
  { matchId:"R32_15", date:"2026-07-07", matchNum:87, venue:"Estadio BBVA", city:"Monterrey", country:"Mexico" },
  { matchId:"R32_16", date:"2026-07-07", matchNum:88, venue:"Estadio Akron", city:"Guadalajara", country:"Mexico" },
  // Round of 16 (July 9-12)
  { matchId:"R16_1", date:"2026-07-09", matchNum:89, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"R16_2", date:"2026-07-09", matchNum:90, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"R16_3", date:"2026-07-10", matchNum:91, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"R16_4", date:"2026-07-10", matchNum:92, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  { matchId:"R16_5", date:"2026-07-11", matchNum:93, venue:"NRG Stadium", city:"Houston", country:"USA" },
  { matchId:"R16_6", date:"2026-07-11", matchNum:94, venue:"Mercedes-Benz Stadium", city:"Atlanta", country:"USA" },
  { matchId:"R16_7", date:"2026-07-12", matchNum:95, venue:"BC Place", city:"Vancouver", country:"Canada" },
  { matchId:"R16_8", date:"2026-07-12", matchNum:96, venue:"Levi's Stadium", city:"San Francisco Bay Area", country:"USA" },
  // Quarter-Finals (July 14-15)
  { matchId:"QF_1", date:"2026-07-14", matchNum:97, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  { matchId:"QF_2", date:"2026-07-14", matchNum:98, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"QF_3", date:"2026-07-15", matchNum:99, venue:"SoFi Stadium", city:"Los Angeles", country:"USA" },
  { matchId:"QF_4", date:"2026-07-15", matchNum:100, venue:"NRG Stadium", city:"Houston", country:"USA" },
  // Semi-Finals (July 18-19)
  { matchId:"SF_1", date:"2026-07-18", matchNum:101, venue:"AT&T Stadium", city:"Dallas", country:"USA" },
  { matchId:"SF_2", date:"2026-07-19", matchNum:102, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
  // 3rd Place (July 18)
  { matchId:"3RD",  date:"2026-07-18", matchNum:103, venue:"Hard Rock Stadium", city:"Miami", country:"USA" },
  // Final (July 19)
  { matchId:"FINAL", date:"2026-07-19", matchNum:104, venue:"MetLife Stadium", city:"New York / New Jersey", country:"USA" },
];

