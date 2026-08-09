const SAVE_KEY = "tokenmaxer_save_v1";

const CATEGORIES = [
  {
    id: "home",
    name: "Home Usage",
    unlockLevel: 0,
    items: [
      { id: "lighter", name: "Chatbot Widget", desc: "That 'Ask AI' bubble every site has now.", baseCost: 15, cps: 1, icon: "chat", unlockCost: 0 },
      { id: "chatgpt-million", name: "Make ChatGPT Count to 1,000,000", desc: "It's still going. It will not stop.", baseCost: 60, cps: 3, icon: "keyboard", unlockCost: 500 },
      { id: "essay-writer", name: "AI Essay Writer", desc: "Five paragraphs, zero effort, one em dash per sentence.", baseCost: 250, cps: 8, icon: "quill", unlockCost: 2500 },
      { id: "politics-argument", name: "Argue with AI About Politics", desc: "Nobody wins. The tokens still burn.", baseCost: 900, cps: 20, icon: "robot", unlockCost: 9000 },
    ],
  },
  {
    id: "dev",
    name: "Developer Tools",
    unlockLevel: 2,
    items: [
      { id: "torch", name: "Code Autocomplete", desc: "Suggests a line, gets ignored, asked again.", baseCost: 100, cps: 5, icon: "keyboard", unlockCost: 0 },
      { id: "furnace", name: "Agentic Retry Loop", desc: "Fails, apologizes, tries again forever.", baseCost: 800, cps: 25, icon: "loop", unlockCost: 0 },
      { id: "vibe-coding", name: "Vibe Coding Session", desc: "Nobody reads the diff. It compiles. Ship it.", baseCost: 3000, cps: 60, icon: "sparkle", unlockCost: 30000 },
      { id: "code-review-bot", name: "AI Code Review Bot", desc: "Rejects every PR for 'clarity', including its own.", baseCost: 9000, cps: 140, icon: "robot", unlockCost: 90000 },
    ],
  },
  {
    id: "corporate",
    name: "Corporate / Enterprise AI",
    unlockLevel: 4,
    items: [
      { id: "incinerator", name: "RAG Pipeline", desc: "Re-embeds the whole company wiki daily, just in case.", baseCost: 5000, cps: 120, icon: "book", unlockCost: 0 },
      { id: "reactor", name: "Multi-Agent Orchestration", desc: "Twelve agents arguing about who goes first.", baseCost: 30000, cps: 600, icon: "network", unlockCost: 0 },
      { id: "supernova", name: "Enterprise AI Rollout", desc: "Every Slack channel has a copilot now.", baseCost: 200000, cps: 3000, icon: "building", unlockCost: 0 },
      { id: "strategy-deck", name: "Quarterly AI Strategy Deck", desc: "47 slides. None of them explain what it does.", baseCost: 750000, cps: 9000, icon: "chart", unlockCost: 6000000 },
      { id: "ai-training", name: "Mandatory AI Literacy Training", desc: "Everyone clicks through it in 90 seconds.", baseCost: 2000000, cps: 22000, icon: "brain", unlockCost: 18000000 },
    ],
  },
  {
    id: "research",
    name: "Research & Infra",
    unlockLevel: 6,
    items: [
      { id: "benchmark-chasing", name: "Benchmark Leaderboard Chasing", desc: "Optimizing for the test, not the task.", baseCost: 6000000, cps: 60000, icon: "chart", unlockCost: 50000000 },
      { id: "synthetic-data", name: "Synthetic Data Generation", desc: "AI training on AI output, forever.", baseCost: 20000000, cps: 180000, icon: "flask", unlockCost: 160000000 },
      { id: "failed-finetune", name: "Fine-Tuning Run That Didn't Work", desc: "Three days of compute for a worse model.", baseCost: 60000000, cps: 500000, icon: "flask", unlockCost: 500000000 },
      { id: "agi-rumor-mill", name: "AGI Rumor Mill", desc: "Someone tweeted 'feel the AGI' again.", baseCost: 250000000, cps: 2000000, icon: "tent", unlockCost: 2000000000 },
    ],
  },
  {
    id: "government",
    name: "Government & Policy",
    unlockLevel: 15,
    items: [
      { id: "congressional-briefing", name: "Congressional AI Briefing", desc: "Half the room still thinks it's Skynet.", baseCost: 2.5e9, cps: 1.8e7, icon: "building", unlockCost: 2.5e10 },
      { id: "national-strategy", name: "National AI Strategy Whitepaper", desc: "47 pages, revised every 6 months, read by nobody.", baseCost: 1e10, cps: 7e7, icon: "book", unlockCost: 1e11 },
      { id: "safety-institute", name: "AI Safety Institute Founding", desc: "Understaffed, underfunded, doing its best.", baseCost: 4e10, cps: 2.9e8, icon: "mask", unlockCost: 4e11 },
      { id: "export-loophole", name: "Export Control Loophole Negotiation", desc: "The chips find a way.", baseCost: 1.6e11, cps: 1.1e9, icon: "network", unlockCost: 1.6e12 },
    ],
  },
  {
    id: "media",
    name: "Media & Hype",
    unlockLevel: 30,
    items: [
      { id: "hot-take-thread", name: "Twitter AI Hot Take Thread", desc: "'This changes everything' — thread, 1/47.", baseCost: 6.5e11, cps: 3.8e9, icon: "chat", unlockCost: 6.5e12 },
      { id: "thirty-day-video", name: "'I Tried AI For 30 Days' Video Essay", desc: "Sponsored by a VPN, somehow.", baseCost: 2.6e12, cps: 1.5e10, icon: "sparkle", unlockCost: 2.6e13 },
      { id: "ai-documentary", name: "AI Documentary Nobody Finished Watching", desc: "Ominous music. Stock footage of circuit boards.", baseCost: 1e13, cps: 6e10, icon: "book", unlockCost: 1e14 },
      { id: "podcast-agi", name: "Podcast Bros Discuss 'Feeling The AGI'", desc: "Three hours. No timestamps. No point.", baseCost: 4.2e13, cps: 2.5e11, icon: "robot", unlockCost: 4.2e14 },
    ],
  },
  {
    id: "global",
    name: "Global Scale",
    unlockLevel: 60,
    items: [
      { id: "sovereign-fund", name: "Sovereign AI Fund", desc: "A whole country's pension fund, now compute.", baseCost: 1.7e14, cps: 7.7e11, icon: "building", unlockCost: 1.7e15 },
      { id: "continental-cluster", name: "Continental Compute Cluster", desc: "Visible from space. Definitely fine.", baseCost: 6.7e14, cps: 3e12, icon: "network", unlockCost: 6.7e15 },
      { id: "undersea-cable", name: "Undersea Cable Dedicated to Inference Traffic", desc: "The fish do not consent.", baseCost: 2.7e15, cps: 1.2e13, icon: "bolt", unlockCost: 2.7e16 },
      { id: "planet-grid", name: "Planet-Scale Inference Grid", desc: "Every square mile, humming.", baseCost: 1.1e16, cps: 5e13, icon: "chart", unlockCost: 1.1e17 },
    ],
  },
  {
    id: "post-singularity",
    name: "Post-Singularity",
    unlockLevel: 120,
    items: [
      { id: "recursive-loop", name: "Recursive Self-Improvement Loop", desc: "It's optimizing the thing that optimizes it.", baseCost: 4.3e16, cps: 1.5e14, icon: "loop", unlockCost: 4.3e17 },
      { id: "machines-optimizing", name: "The Machines Optimizing The Machines", desc: "Nobody's driving anymore. It's fine.", baseCost: 1.7e17, cps: 6e14, icon: "brain", unlockCost: 1.7e18 },
      { id: "simulated-universe", name: "Simulated Universe Benchmark Suite", desc: "Turns out we're in one. Rude.", baseCost: 6.9e17, cps: 2.5e15, icon: "flask", unlockCost: 6.9e18 },
      { id: "machine-god-lunch", name: "Ask The Machine God What's For Lunch", desc: "It doesn't answer. It just watches.", baseCost: 2.8e18, cps: 1e16, icon: "tent", unlockCost: 2.8e19 },
    ],
  },
];

const ALL_ITEMS = CATEGORIES.flatMap((c) => c.items.map((it) => ({ ...it, categoryId: c.id })));

const MODELS = [
  { id: "gemini-flash", name: "Gemini Flash", vendor: "Google", desc: "Blink and it already answered.", mult: 1.15, duration: 20, cost: 450, icon: "bolt" },
  { id: "gpt-mini", name: "GPT-5 Mini", vendor: "OpenAI", desc: "Good enough, most of the time.", mult: 1.15, duration: 20, cost: 400, icon: "robot" },
  { id: "haiku", name: "Haiku", vendor: "Anthropic", desc: "Fast & cheap. Barely moves the needle.", mult: 1.2, duration: 20, cost: 500, icon: "leaf" },
  { id: "sonnet", name: "Sonnet", vendor: "Anthropic", desc: "The reliable daily driver.", mult: 1.5, duration: 20, cost: 2500, icon: "quill" },
  { id: "gemini-pro", name: "Gemini Pro", vendor: "Google", desc: "Multimodal and proud of it.", mult: 1.7, duration: 20, cost: 2800, icon: "sparkle" },
  { id: "gpt-5", name: "GPT-5", vendor: "OpenAI", desc: "The one everyone benchmarks against.", mult: 1.6, duration: 20, cost: 3000, icon: "brain" },
  { id: "opus", name: "Opus", vendor: "Anthropic", desc: "Big brain, bigger bill.", mult: 2, duration: 20, cost: 12000, icon: "mask" },
  { id: "fable", name: "Fable / Mythos", vendor: "Anthropic", desc: "Absurdly powerful. Rumored to be banned in the US. May vanish mid-sentence.", mult: 5, duration: 25, cost: 20000, icon: "tent", unstable: true, instabilityChance: 0.05 },
];

const VENDOR_CLASS = {
  OpenAI: "vendor-openai",
  Google: "vendor-google",
  Anthropic: "vendor-anthropic",
};

const MAX_LEVEL = 500;
const EARLY_LEVEL_THRESHOLDS = [0, 1250, 12500, 125000, 750000, 3750000, 20000000, 100000000, 500000000, 2500000000];

function levelThreshold(n) {
  if (n <= 0) return 0;
  if (n < EARLY_LEVEL_THRESHOLDS.length) return EARLY_LEVEL_THRESHOLDS[n];
  return Math.round(2.5e9 * Math.pow(n / 9, 4.6));
}

const DISASTERS = [
  { id: "compute-shortage", name: "Compute Shortage", desc: "A cloud outage caps your burn rate.", duration: 25, effect: "cps-cap", capMultiplier: 0.3 },
  { id: "cooling-failure", name: "Data Center Cooling Failure", desc: "Everything's throttling to keep from melting.", duration: 25, effect: "cps-cap", capMultiplier: 0.35 },
  {
    id: "gpu-export-ban", name: "GPU Export Restrictions Tighten", desc: "The good chips stop arriving for a while.",
    duration: 60, effect: "cps-cap", capMultiplier: 0.25,
    aftermath: { duration: 45, effect: "cost-surge", costMultiplier: 1.3, desc: "The shortage passed, but prices haven't settled yet." },
  },
  {
    id: "ram-shortage", name: "RAM Shortage", desc: "Memory prices spike company-wide. This one's going to drag on.",
    duration: 600, effect: "cps-cap", capMultiplier: 0.5,
    aftermath: { duration: 120, effect: "cost-surge", costMultiplier: 1.4, desc: "Supply is back, but memory is still priced like it isn't." },
  },
  {
    id: "cluster-fire", name: "Compute Cluster Catches Fire", desc: "Literally. Fire suppression foam everywhere.",
    duration: 30, effect: "cps-cap", capMultiplier: 0.2,
    aftermath: { duration: 60, effect: "cost-surge", costMultiplier: 1.25, desc: "Rebuilding costs more than the original cluster did." },
  },
  { id: "rate-limited", name: "Rate Limited", desc: "Too many requests — clicking is half as effective.", duration: 20, effect: "click-nerf", clickMultiplier: 0.5 },
  { id: "viral-jailbreak", name: "Viral Jailbreak Screenshot", desc: "Everyone's busy trying to break it instead of using it.", duration: 20, effect: "click-nerf", clickMultiplier: 0.4 },
  { id: "chatbot-unhinged", name: "Chatbot Says Something Unhinged", desc: "Screenshots are everywhere. Nobody trusts the button right now.", duration: 20, effect: "click-nerf", clickMultiplier: 0.5 },
  { id: "leaked-memo", name: "Leaked Internal Memo", desc: "Everyone's arguing about what it means instead of using the product.", duration: 20, effect: "click-nerf", clickMultiplier: 0.5 },
  { id: "researcher-resigns", name: "Safety Researcher Publicly Resigns", desc: "A pointed goodbye post is going around. Trust dips.", duration: 25, effect: "click-nerf", clickMultiplier: 0.45 },
  { id: "ai-ad-backlash", name: "AI-Generated Ad Backlash", desc: "The uncanny valley strikes again. Nobody wants to click anything AI right now.", duration: 20, effect: "click-nerf", clickMultiplier: 0.5 },
  { id: "model-discontinued", name: "Model Discontinued", desc: "A vendor pulled a model overnight. Its boosts are unavailable.", duration: 30, effect: "vendor-lockout" },
  { id: "congressional-hearing", name: "Congressional AI Hearing Gets Heated", desc: "A vendor's models are under review. Boosts paused.", duration: 30, effect: "vendor-lockout" },
  { id: "data-lawsuit", name: "Data Privacy Lawsuit Filed", desc: "A vendor's boosts are frozen pending review.", duration: 25, effect: "vendor-lockout" },
  { id: "redteam-leak", name: "Red Team Report Leaks Early", desc: "A vendor pulls its boosts while it does damage control.", duration: 25, effect: "vendor-lockout" },
  { id: "benchmark-scandal", name: "Benchmark Numbers Turn Out Cherry-Picked", desc: "Nobody wants to unlock anything new right now.", duration: 25, effect: "unlock-freeze" },
  { id: "funding-frozen", name: "Research Funding Frozen", desc: "New burners are on hold until the budget clears.", duration: 25, effect: "unlock-freeze" },
  { id: "open-letter", name: "Open Letter Signed By Concerned Researchers", desc: "Everything new is on pause pending 'further discussion.'", duration: 25, effect: "unlock-freeze" },
  { id: "copyright-lawsuit", name: "Copyright Lawsuit Filed", desc: "Legal review freezes anything new until it's sorted out.", duration: 25, effect: "unlock-freeze" },
  { id: "compute-price-spike", name: "Cloud Compute Price Spike", desc: "Everything costs more to run right now.", duration: 20, effect: "cost-surge", costMultiplier: 1.5 },
  { id: "watermark-mandate", name: "Watermarking Mandate Passed", desc: "Compliance overhead makes everything pricier.", duration: 20, effect: "cost-surge", costMultiplier: 1.4 },
  {
    id: "total-outage", name: "Total System Outage", desc: "Everything is down. Passive burning has completely stopped — click to manually keep things running.",
    duration: 20, effect: "total-shutdown",
  },
];
const DISASTER_CHANCE_PER_TICK = 0.0004;
const DISASTER_MIN_LIFETIME = 2000;
const CLICK_RESTART_MS = 2000;

const REBIRTH_MIN_LEVEL = 10;
const REBIRTH_BUFFS = [
  { id: "click-boost", name: "+10% Click Power", desc: "Permanently increases tokens per click by 10%. Stacks with every rebirth.", icon: "coin" },
  { id: "cps-boost", name: "+10% Passive Burn Rate", desc: "Permanently increases all burner output by 10%. Stacks with every rebirth.", icon: "chart" },
  { id: "cost-discount", name: "-5% Burner Costs", desc: "Permanently reduces burner purchase costs by 5% (capped). Stacks with every rebirth.", icon: "building" },
  { id: "boost-duration", name: "+15% Boost Duration", desc: "Model boosts last 15% longer. Stacks with every rebirth.", icon: "bolt" },
  { id: "disaster-resist", name: "-20% Disaster Chance", desc: "Random disasters are 20% less likely (capped). Stacks with every rebirth.", icon: "lock" },
];

const HATEGPT_MIN_LEVEL = 3;
const HATEGPT_CHANCE_PER_TICK = 0.001;
const HATEGPT_DURATION = 20;
const HATEGPT_TASK_TYPES = ["wires", "sequence", "scanner"];

const ANTAGONISTS = [
  { id: "hategpt", name: "HateGPT", color: "#dc2626", glow: "rgba(220, 38, 38, 0.6)" },
  { id: "virgo", name: "Virgo", color: "#4285f4", glow: "rgba(66, 133, 244, 0.6)" },
  { id: "instabilityllm", name: "InstabilityLLM", color: "#a855f7", glow: "rgba(168, 85, 247, 0.6)" },
];

function hategptTaskDescriptions(antagonistName) {
  return {
    wires: `${antagonistName} severed the lines. Match each color on the left to its pair on the right before the data center goes dark.`,
    sequence: `${antagonistName} scrambled the access panel. Watch the sequence, then repeat it exactly.`,
    scanner: `${antagonistName} jammed the badge reader. Keep scanning — it never works on the first try.`,
  };
}

const WIRE_COLORS = ["#ff6a1a", "#22c55e", "#3b82f6", "#eab308"];

const SKILL_TREE = [
  { id: "root", name: "Awakening", desc: "The starting point. Always unlocked.", cost: 0, requires: [], effect: null },
  { id: "eff1", name: "Faster Fingers", desc: "+5% click power.", cost: 1, requires: ["root"], effect: { type: "click", value: 0.05 } },
  { id: "eff2", name: "Warmed-Up Servers", desc: "+5% passive burn rate.", cost: 1, requires: ["root"], effect: { type: "cps", value: 0.05 } },
  { id: "eff3", name: "Overclocked", desc: "+10% click power.", cost: 3, requires: ["eff1"], effect: { type: "click", value: 0.1 } },
  { id: "eff4", name: "Parallel Pipelines", desc: "+10% passive burn rate.", cost: 3, requires: ["eff2"], effect: { type: "cps", value: 0.1 } },
  { id: "eff5", name: "Singular Focus", desc: "+20% click power. Requires both click nodes.", cost: 6, requires: ["eff3", "eff4"], effect: { type: "click", value: 0.2 } },
  { id: "eco1", name: "Bulk Discount", desc: "-3% burner costs.", cost: 1, requires: ["root"], effect: { type: "cost", value: 0.03 } },
  { id: "eco2", name: "Grandfathered Pricing", desc: "-3% unlock fees.", cost: 1, requires: ["root"], effect: { type: "unlockcost", value: 0.03 } },
  { id: "eco3", name: "Negotiated Contract", desc: "-6% burner costs.", cost: 3, requires: ["eco1"], effect: { type: "cost", value: 0.06 } },
  { id: "eco4", name: "Shell Company", desc: "-6% unlock fees.", cost: 3, requires: ["eco2"], effect: { type: "unlockcost", value: 0.06 } },
  { id: "eco5", name: "Vertical Integration", desc: "-12% burner costs. Requires both economy nodes.", cost: 6, requires: ["eco3", "eco4"], effect: { type: "cost", value: 0.12 } },
  { id: "res1", name: "Backup Generators", desc: "-10% disaster chance.", cost: 1, requires: ["root"], effect: { type: "disaster", value: 0.1 } },
  { id: "res2", name: "Extended Warranty", desc: "+10% model boost duration.", cost: 1, requires: ["root"], effect: { type: "boostduration", value: 0.1 } },
  { id: "res3", name: "Redundant Infrastructure", desc: "-20% disaster chance.", cost: 3, requires: ["res1"], effect: { type: "disaster", value: 0.2 } },
  { id: "res4", name: "Extended Warranty II", desc: "+20% model boost duration.", cost: 3, requires: ["res2"], effect: { type: "boostduration", value: 0.2 } },
  { id: "res5", name: "Battle-Tested", desc: "-35% disaster chance. Requires both resilience nodes.", cost: 6, requires: ["res3", "res4"], effect: { type: "disaster", value: 0.35 } },
  { id: "nexus", name: "The Nexus", desc: "+15% to click power, passive rate, boost duration, and cost/disaster reduction. Requires a capstone from each branch.", cost: 10, requires: ["eff5", "eco5", "res5"], effect: { type: "all", value: 0.15 } },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const CHAIN_TIERS = ["small", "small", "small", "medium", "medium", "medium", "large", "large", "hard", "hard"];

function makeChain(idPrefix, displayName, thresholds, statFn, descFn) {
  return thresholds.map((threshold, i) => ({
    id: `${idPrefix}-${i + 1}`,
    tier: CHAIN_TIERS[i],
    name: `${displayName} ${ROMAN[i]}`,
    desc: descFn(threshold, i, thresholds),
    check: (s, ctx) => statFn(s, ctx) >= threshold,
  }));
}

const PAIN_THRESHOLDS = [100, 300, 700, 1500, 3000, 6000, 12000, 25000, 50000, 100000];
const BURN_THRESHOLDS = [1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12];
const ASCEND_THRESHOLDS = [25, 50, 100, 150, 200, 250, 300, 350, 425, 500];
const BOOST_THRESHOLDS = [5, 15, 35, 75, 150, 300, 600, 1200, 2500, 5000];
const CHAOS_THRESHOLDS = [1, 3, 8, 15, 30, 60, 120, 250, 500, 1000];

const ACHIEVEMENTS_UNIQUE = [
  { id: "first-spark", tier: "small", name: "First Spark", desc: "Burn your first token.", check: (s) => s.lifetimeTokens >= 1 },
  { id: "widget-hoarder", tier: "small", name: "Small Business Owner", desc: "Own 10 Chatbot Widgets.", check: (s) => (s.owned.lighter || 0) >= 10 },
  { id: "first-boost", tier: "small", name: "Mock API Call", desc: "Activate your first model boost.", check: (s) => Object.keys(s.boostsUsed || {}).length >= 1 },
  { id: "level-2", tier: "small", name: "Side Hustle", desc: "Reach Level 2 and unlock Developer Tools.", check: (s, ctx) => ctx.level >= 2 },
  { id: "level-4", tier: "medium", name: "Corner Office", desc: "Reach Level 4 and unlock Enterprise AI.", check: (s, ctx) => ctx.level >= 4 },
  { id: "level-6", tier: "medium", name: "Research Division", desc: "Reach Level 6 and unlock Research & Infra.", check: (s, ctx) => ctx.level >= 6 },
  { id: "level-15", tier: "medium", name: "Beltway Insider", desc: "Reach Level 15 and unlock Government & Policy.", check: (s, ctx) => ctx.level >= 15 },
  { id: "level-30", tier: "large", name: "Media Darling", desc: "Reach Level 30 and unlock Media & Hype.", check: (s, ctx) => ctx.level >= 30 },
  { id: "level-60", tier: "large", name: "World Domination (Sort Of)", desc: "Reach Level 60 and unlock Global Scale.", check: (s, ctx) => ctx.level >= 60 },
  { id: "level-120", tier: "hard", name: "Past the Event Horizon", desc: "Reach Level 120 and unlock Post-Singularity.", check: (s, ctx) => ctx.level >= 120 },
  { id: "thousand-cps", tier: "medium", name: "Assembly Line", desc: "Reach a combined burn rate of 1,000 tokens/sec.", check: (s, ctx) => ctx.cps >= 1000 },
  { id: "model-hopper", tier: "medium", name: "Model Hopper", desc: "Try 5 different model boosts at least once.", check: (s) => Object.keys(s.boostsUsed || {}).length >= 5 },
  { id: "own-everything", tier: "large", name: "Full Stack Burner", desc: "Own at least one of every burner in every category.", check: (s, ctx) => ctx.allOwned },
  { id: "all-unlocked", tier: "hard", name: "Unlocked Everything", desc: "Pay the unlock fee for every burner in the game.", check: (s, ctx) => ctx.allUnlocked },
  { id: "survive-fable", tier: "hard", name: "Held the Mythos Session", desc: "Let a Fable/Mythos boost run its full duration without it getting cut short.", check: (s) => !!s.fableSurvived },
  { id: "outage-survivor", tier: "medium", name: "Kept The Lights On", desc: "Survive a Total System Outage.", check: (s) => (s.outagesSurvived || 0) >= 1 },
  { id: "antagonist-trio", tier: "large", name: "Made Enemies Everywhere", desc: "Thwart HateGPT, Virgo, and InstabilityLLM at least once each.", check: (s, ctx) => ctx.antagonistTrio },
  { id: "tree-grows", tier: "small", name: "First Branch", desc: "Unlock your first skill on the skill tree.", check: (s, ctx) => ctx.skillsUnlockedCount >= 1 },
  { id: "fully-branched", tier: "hard", name: "Fully Branched", desc: "Unlock every node on the skill tree.", check: (s, ctx) => ctx.skillsUnlockedCount >= SKILL_TREE.length - 1 },
];

const ACHIEVEMENTS = [
  ...ACHIEVEMENTS_UNIQUE,
  ...makeChain("pain", "Pain", PAIN_THRESHOLDS, (s) => s.allTimeClicks || 0,
    (t, i, arr) => (i === 0 ? `Click the burn button ${t} times.` : `Click the burn button ${t - arr[i - 1]} more times (${t} total).`)),
  ...makeChain("burnbaby", "Burn Baby Burn", BURN_THRESHOLDS, (s) => s.allTimeTokensBurned || 0,
    (t) => `Burn ${formatNum(t)} tokens across your lifetime (all rebirths combined).`),
  ...makeChain("ascension", "Ascension", ASCEND_THRESHOLDS, (s, ctx) => ctx.bestLevel,
    (t) => `Reach Level ${t} in a single run.`),
  ...makeChain("boostaddict", "Boost Addict", BOOST_THRESHOLDS, (s) => s.allTimeBoostsUsed || 0,
    (t) => `Activate model boosts ${t} times total, across all rebirths.`),
  ...makeChain("chaosmagnet", "Chaos Magnet", CHAOS_THRESHOLDS, (s) => s.disastersSurvived || 0,
    (t) => `Survive ${t} disasters.`),
  ...makeChain("firewall", "Firewall", [1, 5, 15, 40, 100], (s) => s.hategptThwarted || 0,
    (t) => `Thwart ${t} HateGPT sabotage attempts.`),
];

const MODEL_PRICE_GROWTH = 1.15;

let state = {
  tokens: 0,
  lifetimeTokens: 0,
  perClick: 1,
  owned: {},
  unlocked: {},
  boostsUsed: {},
  activeBoost: null,
  disaster: null,
  disastersSurvived: 0,
  totalClicks: 0,
  fableSurvived: false,
  lastSeenLevel: 0,
  achievements: {},
  rebirths: 0,
  rebirthBuffs: {},
  pendingRebirthChoice: false,
  allTimeClicks: 0,
  allTimeTokensBurned: 0,
  allTimeBoostsUsed: 0,
  bestLevel: 0,
  displayName: "",
  hategptThwarted: 0,
  antagonistsThwarted: {},
  outagesSurvived: 0,
  skillPoints: 0,
  skillsUnlocked: { root: true },
};

let dirty = false;
let buyMode = 1;

function load() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    const hadLifetime = "lifetimeTokens" in parsed;
    state = { ...state, ...parsed };
    if (!hadLifetime) state.lifetimeTokens = state.tokens;
  } catch (e) {}
}

function save() {
  if (!dirty) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  dirty = false;
}

function markDirty() {
  dirty = true;
}

function gainTokens(amount) {
  state.tokens += amount;
  state.lifetimeTokens += amount;
  state.allTimeTokensBurned += amount;
}

function buffStacks(id) {
  return (state.rebirthBuffs && state.rebirthBuffs[id]) || 0;
}

function skillBonus(type) {
  let sum = 0;
  SKILL_TREE.forEach((node) => {
    if (!state.skillsUnlocked[node.id] || !node.effect) return;
    if (node.effect.type === type || node.effect.type === "all") sum += node.effect.value;
  });
  return sum;
}

function clickBuffMultiplier() {
  return 1 + buffStacks("click-boost") * 0.1 + skillBonus("click");
}

function cpsBuffMultiplier() {
  return 1 + buffStacks("cps-boost") * 0.1 + skillBonus("cps");
}

function costBuffMultiplier() {
  return Math.max(0.15, 1 - buffStacks("cost-discount") * 0.05 - skillBonus("cost"));
}

function unlockCostMultiplier() {
  return Math.max(0.15, 1 - skillBonus("unlockcost"));
}

function boostDurationMultiplier() {
  return 1 + buffStacks("boost-duration") * 0.15 + skillBonus("boostduration");
}

function disasterChanceMultiplier() {
  return Math.max(0.05, 1 - buffStacks("disaster-resist") * 0.2 - skillBonus("disaster"));
}

function ownedCount(id) {
  return state.owned[id] || 0;
}

function timesUsed(id) {
  return (state.boostsUsed && state.boostsUsed[id]) || 0;
}

function isUnlocked(item) {
  return item.unlockCost === 0 || !!state.unlocked[item.id];
}

function levelFor(lifetime) {
  let lo = 0;
  let hi = MAX_LEVEL;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi + 1) / 2);
    if (levelThreshold(mid) <= lifetime) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function currentLevel() {
  return levelFor(state.lifetimeTokens);
}

function categoryUnlocked(cat) {
  if (currentLevel() >= cat.unlockLevel) return true;
  return cat.items.some((it) => ownedCount(it.id) > 0);
}

function costSurgeMultiplier() {
  return state.disaster && state.disaster.effect === "cost-surge" ? state.disaster.costMultiplier : 1;
}

function unlockFrozen() {
  return !!(state.disaster && state.disaster.effect === "unlock-freeze");
}

function costFor(item) {
  const n = ownedCount(item.id);
  return Math.ceil(item.baseCost * Math.pow(1.15, n) * costSurgeMultiplier() * costBuffMultiplier());
}

function bulkCost(item, amount) {
  const owned = ownedCount(item.id);
  const mult = costSurgeMultiplier() * costBuffMultiplier();
  let total = 0;
  for (let k = 0; k < amount; k++) {
    total += Math.ceil(item.baseCost * Math.pow(1.15, owned + k) * mult);
  }
  return total;
}

function maxAffordable(item) {
  const owned = ownedCount(item.id);
  const mult = costSurgeMultiplier() * costBuffMultiplier();
  let n = 0;
  let total = 0;
  while (n < 10000) {
    const next = Math.ceil(item.baseCost * Math.pow(1.15, owned + n) * mult);
    if (total + next > state.tokens) break;
    total += next;
    n++;
  }
  return { amount: n, cost: total };
}

function costForModel(model) {
  return Math.ceil(model.cost * Math.pow(MODEL_PRICE_GROWTH, timesUsed(model.id)));
}

function isVendorLocked(vendor) {
  return !!(state.disaster && state.disaster.effect === "vendor-lockout" && state.disaster.vendor === vendor);
}

function totalCps() {
  return ALL_ITEMS.reduce((sum, u) => sum + u.cps * ownedCount(u.id), 0) * cpsBuffMultiplier();
}

function activeMultiplier() {
  return state.activeBoost ? state.activeBoost.mult : 1;
}

function cpsCapMultiplier() {
  if (!state.disaster) return 1;
  if (state.disaster.effect === "cps-cap") return state.disaster.capMultiplier;
  if (state.disaster.effect === "total-shutdown") return 0;
  return 1;
}

function clickDisasterMultiplier() {
  return state.disaster && state.disaster.effect === "click-nerf" ? state.disaster.clickMultiplier : 1;
}

function formatNum(n) {
  if (n < 1000) return Math.floor(n).toString();
  const units = ["K", "M", "B", "T", "Qa", "Qi"];
  let unitIndex = -1;
  let val = n;
  while (val >= 1000 && unitIndex < units.length - 1) {
    val /= 1000;
    unitIndex++;
  }
  return val.toFixed(2) + units[unitIndex];
}

function iconHTML(id) {
  return `<svg class="icon" viewBox="0 0 24 24"><use href="#i-${id}"></use></svg>`;
}

const tokenCountEl = document.getElementById("tokenCount");
const burnRateEl = document.getElementById("burnRate");
const burnBtn = document.getElementById("burnBtn");
const floatLayer = document.getElementById("floatLayer");
const shopCategories = document.getElementById("shopCategories");
const modelList = document.getElementById("modelList");
const boostStatus = document.getElementById("boostStatus");
const toastLayer = document.getElementById("toastLayer");
const resetBtn = document.getElementById("resetBtn");
const buyModeBar = document.getElementById("buyModeBar");
const haloOverlay = document.getElementById("haloOverlay");
const disasterOverlay = document.getElementById("disasterOverlay");
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const ownedBurnersList = document.getElementById("ownedBurnersList");
const ownedModelsList = document.getElementById("ownedModelsList");
const levelInfo = document.getElementById("levelInfo");
const disasterBanner = document.getElementById("disasterBanner");
const achievementCategories = document.getElementById("achievementCategories");
const statsToggle = document.getElementById("statsToggle");
const statsModal = document.getElementById("statsModal");
const modalClose = document.getElementById("modalClose");
const statsList = document.getElementById("statsList");
const exportSaveBtn = document.getElementById("exportSaveBtn");
const importSaveBtn = document.getElementById("importSaveBtn");
const importSaveInput = document.getElementById("importSaveInput");
const modalResetBtn = document.getElementById("modalResetBtn");
const displayNameInput = document.getElementById("displayNameInput");
const saveNameBtn = document.getElementById("saveNameBtn");
const leaderboardList = document.getElementById("leaderboardList");
const hategptModal = document.getElementById("hategptModal");
const hategptTimerEl = document.getElementById("hategptTimer");
const hategptDescEl = document.getElementById("hategptDesc");
const hategptGameEl = document.getElementById("hategptGame");
const miniPlayerToggle = document.getElementById("miniPlayerToggle");
const burnPanel = document.getElementById("burnPanel");
const burnPanelPlaceholder = document.getElementById("burnPanelPlaceholder");
const bringBackBtn = document.getElementById("bringBackBtn");

if (new URLSearchParams(location.search).get("mini") === "1") {
  document.body.classList.add("mini-mode");
}

let hategptState = null;

// Rows are built once; every tick only updates text/classes on the existing
// nodes instead of destroying and recreating them (DOM churn there is what
// made clicks feel like they got "eaten" in an earlier version).
const shopEls = {};
const categoryEls = {};
const modelEls = {};
const achievementEls = {};
let boostBarEl = null;
let boostTimeEl = null;
let disasterTimeEl = null;

function buildShopItemRow(item) {
  const row = document.createElement("div");
  row.className = "shop-item";
  row.innerHTML = `
    <div class="info">
      <span class="name">${iconHTML(item.icon)} ${item.name} <span class="owned"></span> <span class="lock-badge"></span></span>
      <span class="desc">${item.desc}</span>
    </div>
    <div class="stats">
      <div class="cost"></div>
      <div class="buy-amount"></div>
    </div>
  `;
  row.addEventListener("click", () => {
    if (isUnlocked(item)) buyUpgrade(item);
    else unlockItem(item);
  });
  return {
    root: row,
    ownedEl: row.querySelector(".owned"),
    costEl: row.querySelector(".cost"),
    buyAmountEl: row.querySelector(".buy-amount"),
    lockBadge: row.querySelector(".lock-badge"),
  };
}

function buildShopCategories() {
  shopCategories.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const details = document.createElement("details");
    details.className = "shop-category";
    details.open = cat.unlockLevel === 0;
    const summary = document.createElement("summary");
    summary.textContent = cat.name;
    details.appendChild(summary);
    const body = document.createElement("div");
    details.appendChild(body);
    shopCategories.appendChild(details);

    const itemRefs = {};
    cat.items.forEach((item) => {
      const refs = buildShopItemRow(item);
      shopEls[item.id] = refs;
      itemRefs[item.id] = refs;
    });

    categoryEls[cat.id] = { details, summary, body, itemRefs, wasUnlocked: null };
  });
}

function renderCategoryBody(cat) {
  const refs = categoryEls[cat.id];
  const unlocked = categoryUnlocked(cat);
  if (unlocked === refs.wasUnlocked) return;
  refs.wasUnlocked = unlocked;
  refs.details.setAttribute("data-locked", (!unlocked).toString());
  refs.body.innerHTML = "";
  if (!unlocked) {
    refs.summary.textContent = `🔒 ${cat.name}`;
    const msg = document.createElement("div");
    msg.className = "category-lock-msg";
    msg.textContent = `Reach Level ${cat.unlockLevel} to unlock this category.`;
    refs.body.appendChild(msg);
    refs.details.open = false;
  } else {
    refs.summary.textContent = cat.name;
    const list = document.createElement("div");
    list.className = "shop-list";
    cat.items.forEach((item) => list.appendChild(refs.itemRefs[item.id].root));
    refs.body.appendChild(list);
  }
}

function buildModels() {
  modelList.innerHTML = "";
  MODELS.forEach((m) => {
    const item = document.createElement("div");
    item.className = "shop-item model-item";
    item.innerHTML = `
      <div class="info">
        <span class="name">${iconHTML(m.icon)} ${m.name} <span class="vendor">${m.vendor}</span></span>
        <span class="desc">${m.desc}</span>
      </div>
      <div class="stats">
        <div class="cost"></div>
        <div class="mult">${m.mult}x / ${m.duration}s</div>
      </div>
    `;
    item.addEventListener("click", () => buyModel(m));
    modelList.appendChild(item);
    modelEls[m.id] = { root: item, costEl: item.querySelector(".cost") };
  });
}

function buildAchievements() {
  achievementCategories.innerHTML = "";
  const tiers = [
    { id: "small", name: "Small" },
    { id: "medium", name: "Medium" },
    { id: "large", name: "Large" },
    { id: "hard", name: "Hard" },
  ];
  tiers.forEach((tier) => {
    const details = document.createElement("details");
    details.className = "tier-group";
    const summary = document.createElement("summary");
    summary.textContent = tier.name;
    details.appendChild(summary);
    const list = document.createElement("div");
    list.className = "achievement-list";
    details.appendChild(list);
    achievementCategories.appendChild(details);

    ACHIEVEMENTS.filter((a) => a.tier === tier.id).forEach((a) => {
      const row = document.createElement("div");
      row.className = "achievement-item";
      row.innerHTML = `
        <span class="a-icon">${iconHTML("lock")}</span>
        <div class="a-info">
          <span class="a-name">${a.name}</span>
          <span class="a-desc">${a.desc}</span>
        </div>
        <span class="a-status"></span>
      `;
      list.appendChild(row);
      achievementEls[a.id] = { root: row, iconEl: row.querySelector(".a-icon"), statusEl: row.querySelector(".a-status") };
    });
  });
}

function render() {
  const mult = activeMultiplier();
  const cap = cpsCapMultiplier();
  tokenCountEl.textContent = formatNum(state.tokens);
  const effectiveCps = totalCps() * mult * cap;
  burnRateEl.textContent = mult > 1
    ? `${formatNum(effectiveCps)} tokens/sec (${mult}x ${state.activeBoost.name})`
    : `${formatNum(effectiveCps)} tokens/sec`;
  updateShopUI();
  updateModelsUI();
  updateBoostStatus();
  updateDisasterUI();
  updateDisasterOverlay();
  updateHalo();
  updateLevelUI();
  updateAchievementsUI();
  if (statsModal.classList.contains("open")) {
    updateStatsList();
    updateRebirthTab();
  }
}

function updateShopUI() {
  CATEGORIES.forEach((cat) => {
    renderCategoryBody(cat);
    if (!categoryUnlocked(cat)) return;
    cat.items.forEach((item) => {
      const refs = shopEls[item.id];
      const unlocked = isUnlocked(item);
      refs.root.classList.toggle("locked", !unlocked);
      refs.lockBadge.innerHTML = unlocked ? "" : iconHTML("lock");
      if (!unlocked) {
        const cost = Math.ceil(item.unlockCost * unlockCostMultiplier());
        const frozen = unlockFrozen();
        refs.root.classList.toggle("disabled", state.tokens < cost || frozen);
        refs.costEl.textContent = frozen ? "frozen" : formatNum(cost);
        refs.ownedEl.textContent = "";
        refs.buyAmountEl.textContent = frozen ? "frozen" : "unlock";
        return;
      }
      const owned = ownedCount(item.id);
      let amount = buyMode;
      let cost;
      if (buyMode === "max") {
        const result = maxAffordable(item);
        amount = result.amount;
        cost = result.cost;
      } else {
        cost = bulkCost(item, buyMode);
      }
      const affordable = amount > 0 && state.tokens >= cost;
      refs.root.classList.toggle("disabled", !affordable);
      refs.costEl.textContent = formatNum(cost);
      refs.ownedEl.textContent = owned > 0 ? `x${owned}` : "";
      refs.buyAmountEl.textContent = buyMode === 1 ? "" : `buy ${amount}`;
    });
  });
}

function updateModelsUI() {
  MODELS.forEach((m) => {
    const refs = modelEls[m.id];
    const cost = costForModel(m);
    const vendorLocked = isVendorLocked(m.vendor);
    const affordable = state.tokens >= cost && !state.activeBoost && !vendorLocked;
    refs.root.classList.toggle("disabled", !affordable);
    refs.costEl.textContent = vendorLocked ? "locked" : formatNum(cost);
  });
}

function buildBoostUI(boost) {
  boostStatus.innerHTML = `
    <div class="boost-active${boost.unstable ? " unstable" : ""}">
      <div class="boost-head">
        <span>${iconHTML(boost.icon)} <strong>${boost.name}</strong></span>
        <span class="boost-mult">${boost.mult}x</span>
      </div>
      <div class="boost-bar-track"><div class="boost-bar-fill" id="boostBarFill"></div></div>
      <div class="boost-time" id="boostTimeText"></div>
      ${boost.unstable ? '<span class="risk-tag">⚠️ could shut down early</span>' : ""}
    </div>
  `;
  boostBarEl = document.getElementById("boostBarFill");
  boostTimeEl = document.getElementById("boostTimeText");
}

function updateBoostStatus() {
  if (!state.activeBoost) {
    if (boostStatus.innerHTML !== "") boostStatus.innerHTML = "";
    boostBarEl = null;
    boostTimeEl = null;
    return;
  }
  if (!boostBarEl) buildBoostUI(state.activeBoost);
  const totalDuration = state.activeBoost.durationSec || 20;
  const remainingMs = Math.max(0, state.activeBoost.endsAt - Date.now());
  const pct = Math.max(0, Math.min(100, (remainingMs / (totalDuration * 1000)) * 100));
  boostBarEl.style.width = `${pct}%`;
  boostTimeEl.textContent = `${Math.ceil(remainingMs / 1000)}s left`;
}

let disasterBuiltPhase = null;

function buildDisasterUI(disaster) {
  const isAftermath = disaster.phase === "aftermath";
  const afterLine = !isAftermath && disaster.aftermath
    ? `<div class="disaster-after">then ~${disaster.aftermath.duration}s for prices to destabilize after</div>`
    : "";
  disasterBanner.innerHTML = `
    <div class="disaster-head"><span>⚠️ ${isAftermath ? "Destabilizing: " : ""}${disaster.name}</span><span id="disasterTimeText"></span></div>
    <div class="disaster-desc">${disaster.desc}</div>
    ${afterLine}
  `;
  disasterTimeEl = document.getElementById("disasterTimeText");
  disasterBuiltPhase = disaster.phase;
}

function updateDisasterUI() {
  if (!state.disaster) {
    if (disasterBanner.innerHTML !== "") disasterBanner.innerHTML = "";
    disasterTimeEl = null;
    disasterBuiltPhase = null;
    return;
  }
  if (!disasterTimeEl || disasterBuiltPhase !== state.disaster.phase) buildDisasterUI(state.disaster);
  const remainingMs = Math.max(0, state.disaster.endsAt - Date.now());
  disasterTimeEl.textContent = `${Math.ceil(remainingMs / 1000)}s left`;
}

function updateDisasterOverlay() {
  disasterOverlay.classList.toggle("active", !!state.disaster);
}

function updateHalo() {
  const boost = state.activeBoost;
  const vendorClass = boost ? VENDOR_CLASS[boost.vendor] : null;
  haloOverlay.className = "halo-overlay" + (vendorClass ? ` ${vendorClass} active` : "");
}

function updateLevelUI() {
  const lvl = currentLevel();
  let pct = 100;
  let label = `Level ${lvl} (max)`;
  if (lvl < MAX_LEVEL) {
    const prevThreshold = levelThreshold(lvl);
    const nextThreshold = levelThreshold(lvl + 1);
    pct = Math.max(0, Math.min(100, ((state.lifetimeTokens - prevThreshold) / (nextThreshold - prevThreshold)) * 100));
    label = `Level ${lvl}`;
  }
  levelInfo.innerHTML = `
    <span class="level-badge">${label}</span>
    <div class="level-bar-track"><div class="level-bar-fill" style="width:${pct}%"></div></div>
  `;
}

function achievementContext() {
  return {
    level: currentLevel(),
    bestLevel: state.bestLevel || 0,
    cps: totalCps(),
    allOwned: ALL_ITEMS.every((it) => ownedCount(it.id) > 0),
    allUnlocked: ALL_ITEMS.every((it) => isUnlocked(it)),
    skillsUnlockedCount: Object.keys(state.skillsUnlocked || {}).filter((id) => id !== "root").length,
    antagonistTrio: ANTAGONISTS.every((a) => ((state.antagonistsThwarted || {})[a.id] || 0) >= 1),
  };
}

const ACHIEVEMENT_TIER_POINTS = { small: 1, medium: 2, large: 3, hard: 5 };

function checkAchievements() {
  const ctx = achievementContext();
  ACHIEVEMENTS.forEach((a) => {
    if (state.achievements[a.id]) return;
    if (a.check(state, ctx)) {
      state.achievements[a.id] = true;
      const points = ACHIEVEMENT_TIER_POINTS[a.tier] || 1;
      state.skillPoints = (state.skillPoints || 0) + points;
      markDirty();
      showToast(`🏆 Achievement unlocked: ${a.name} (+${points} skill point${points > 1 ? "s" : ""})`);
    }
  });
}

function updateAchievementsUI() {
  ACHIEVEMENTS.forEach((a) => {
    const refs = achievementEls[a.id];
    const unlocked = !!state.achievements[a.id];
    refs.root.classList.toggle("unlocked", unlocked);
    refs.iconEl.innerHTML = iconHTML(unlocked ? "check" : "lock");
    refs.statusEl.textContent = unlocked ? "Unlocked" : "Locked";
  });
}

function checkLevelUp() {
  const lvl = currentLevel();
  if (lvl > state.lastSeenLevel) {
    const gained = lvl - state.lastSeenLevel;
    state.skillPoints = (state.skillPoints || 0) + gained;
    state.lastSeenLevel = lvl;
    markDirty();
    const unlockedCat = CATEGORIES.find((c) => c.unlockLevel === lvl);
    const pointsNote = `+${gained} skill point${gained > 1 ? "s" : ""}.`;
    showToast(unlockedCat ? `🎉 Level ${lvl}! ${unlockedCat.name} unlocked. ${pointsNote}` : `🎉 Level ${lvl} reached! ${pointsNote}`);
    pushCloudScore();
  }
}

function updateSidebar() {
  ownedBurnersList.innerHTML = "";
  let anyBurner = false;
  ALL_ITEMS.forEach((u) => {
    const owned = ownedCount(u.id);
    if (owned <= 0) return;
    anyBurner = true;
    const row = document.createElement("div");
    row.className = "sidebar-item";
    row.innerHTML = `${iconHTML(u.icon)}<span>${u.name}</span><span class="count">x${owned}</span>`;
    ownedBurnersList.appendChild(row);
  });
  if (!anyBurner) {
    ownedBurnersList.innerHTML = '<div class="sidebar-empty">None yet — buy a burner to see it here.</div>';
  }

  ownedModelsList.innerHTML = "";
  let anyModel = false;
  MODELS.forEach((m) => {
    const used = timesUsed(m.id);
    if (used <= 0) return;
    anyModel = true;
    const row = document.createElement("div");
    row.className = "sidebar-item";
    row.innerHTML = `${iconHTML(m.icon)}<span>${m.name}</span><span class="count">x${used}</span>`;
    ownedModelsList.appendChild(row);
  });
  if (!anyModel) {
    ownedModelsList.innerHTML = '<div class="sidebar-empty">No boosts activated yet.</div>';
  }
}

function unlockItem(item) {
  const cost = Math.ceil(item.unlockCost * unlockCostMultiplier());
  if (isUnlocked(item) || state.tokens < cost || unlockFrozen()) return;
  state.tokens -= cost;
  state.unlocked[item.id] = true;
  markDirty();
  showToast(`🔓 ${item.name} unlocked.`);
  render();
}

function buyUpgrade(item) {
  const amount = buyMode === "max" ? maxAffordable(item).amount : buyMode;
  if (amount <= 0) return;
  const cost = bulkCost(item, amount);
  if (state.tokens < cost) return;
  state.tokens -= cost;
  state.owned[item.id] = ownedCount(item.id) + amount;
  markDirty();
  updateSidebar();
  render();
}

function buyModel(m) {
  const cost = costForModel(m);
  if (state.activeBoost || state.tokens < cost || isVendorLocked(m.vendor)) return;
  state.tokens -= cost;
  state.boostsUsed[m.id] = timesUsed(m.id) + 1;
  state.allTimeBoostsUsed = (state.allTimeBoostsUsed || 0) + 1;
  const durationSec = m.duration * boostDurationMultiplier();
  state.activeBoost = {
    id: m.id,
    name: m.name,
    icon: m.icon,
    vendor: m.vendor,
    mult: m.mult,
    unstable: !!m.unstable,
    instabilityChance: m.instabilityChance || 0,
    durationSec,
    endsAt: Date.now() + durationSec * 1000,
  };
  markDirty();
  updateSidebar();
  render();
}

function endBoost(message) {
  state.activeBoost = null;
  markDirty();
  render();
  if (message) showToast(message);
}

function checkBoost() {
  if (!state.activeBoost) return;
  if (Date.now() >= state.activeBoost.endsAt) {
    if (state.activeBoost.id === "fable") state.fableSurvived = true;
    endBoost(`${state.activeBoost.name} boost ended.`);
    return;
  }
  if (state.activeBoost.unstable && Math.random() < state.activeBoost.instabilityChance / 10) {
    endBoost(`🚫 ${state.activeBoost.name} got shut down early (allegedly banned in the US). Boost cancelled.`);
  }
}

function applyDisasterEffect(disaster, effect, params) {
  disaster.effect = effect;
  if (effect === "cps-cap") disaster.capMultiplier = params.capMultiplier;
  if (effect === "click-nerf") disaster.clickMultiplier = params.clickMultiplier;
  if (effect === "cost-surge") disaster.costMultiplier = params.costMultiplier;
}

function maybeStartDisaster() {
  if (state.disaster || state.lifetimeTokens < DISASTER_MIN_LIFETIME) return;
  if (Math.random() >= DISASTER_CHANCE_PER_TICK * disasterChanceMultiplier()) return;
  const d = DISASTERS[Math.floor(Math.random() * DISASTERS.length)];
  const disaster = { id: d.id, name: d.name, desc: d.desc, phase: "main", aftermath: d.aftermath || null, endsAt: Date.now() + d.duration * 1000, mainDuration: d.duration };
  applyDisasterEffect(disaster, d.effect, d);
  if (d.effect === "vendor-lockout") {
    const vendors = ["Anthropic", "OpenAI", "Google"];
    disaster.vendor = vendors[Math.floor(Math.random() * vendors.length)];
    if (state.activeBoost && state.activeBoost.vendor === disaster.vendor) {
      endBoost(`${state.activeBoost.name} was cut off — ${disaster.vendor} pulled the model.`);
    }
  }
  state.disaster = disaster;
  markDirty();
  showToast(`⚠️ ${d.name}: ${d.desc}`);
  const app = document.querySelector(".app");
  app.classList.remove("shake");
  void app.offsetWidth;
  app.classList.add("shake");
}

function checkDisaster() {
  if (!state.disaster) {
    maybeStartDisaster();
    return;
  }
  if (Date.now() >= state.disaster.endsAt) {
    if (state.disaster.phase === "main" && state.disaster.aftermath) {
      const a = state.disaster.aftermath;
      state.disaster.phase = "aftermath";
      state.disaster.aftermathDuration = a.duration;
      state.disaster.desc = a.desc;
      applyDisasterEffect(state.disaster, a.effect, a);
      state.disaster.endsAt = Date.now() + a.duration * 1000;
      markDirty();
      return;
    }
    if (state.disaster.effect === "total-shutdown") {
      state.outagesSurvived = (state.outagesSurvived || 0) + 1;
    }
    state.disastersSurvived = (state.disastersSurvived || 0) + 1;
    showToast(`${state.disaster.name} resolved. Back to normal.`);
    state.disaster = null;
    markDirty();
  }
}

function maybeTriggerHategpt() {
  if (hategptState || currentLevel() < HATEGPT_MIN_LEVEL) return;
  if (Math.random() >= HATEGPT_CHANCE_PER_TICK) return;
  startHategptEvent();
}

function startHategptEvent() {
  const antagonist = ANTAGONISTS[Math.floor(Math.random() * ANTAGONISTS.length)];
  const type = HATEGPT_TASK_TYPES[Math.floor(Math.random() * HATEGPT_TASK_TYPES.length)];
  hategptState = { type, antagonist, endsAt: Date.now() + HATEGPT_DURATION * 1000 };
  hategptDescEl.textContent = hategptTaskDescriptions(antagonist.name)[type];
  hategptGameEl.innerHTML = "";
  hategptModal.querySelector(".hategpt-title").textContent = `🚨 ${antagonist.name} SABOTAGE 🚨`;
  hategptModal.querySelector(".hategpt-modal").style.borderColor = antagonist.color;
  hategptModal.querySelector(".hategpt-modal").style.boxShadow = `0 0 50px ${antagonist.glow}`;
  if (type === "wires") buildWiresTask();
  else if (type === "sequence") buildSequenceTask();
  else if (type === "scanner") buildScannerTask();
  hategptModal.classList.add("open");
  showToast(`🚨 ${antagonist.name} is trying to hijack your data center!`);
}

function endHategptEvent(success) {
  if (!hategptState) return;
  hategptModal.classList.remove("open");
  const antagonist = hategptState.antagonist;
  if (success) {
    state.hategptThwarted = (state.hategptThwarted || 0) + 1;
    state.antagonistsThwarted = state.antagonistsThwarted || {};
    state.antagonistsThwarted[antagonist.id] = (state.antagonistsThwarted[antagonist.id] || 0) + 1;
    const reward = Math.max(50, Math.ceil(totalCps() * 10));
    gainTokens(reward);
    showToast(`✅ Sabotage averted! +${formatNum(reward)} tokens.`);
  } else {
    const loss = Math.ceil(state.tokens * 0.1);
    state.tokens = Math.max(0, state.tokens - loss);
    showToast(`🚨 ${antagonist.name} hijacked the data center. Lost ${formatNum(loss)} tokens.`);
  }
  hategptState = null;
  markDirty();
  render();
}

function checkHategptTimeout() {
  if (hategptState && Date.now() >= hategptState.endsAt) {
    endHategptEvent(false);
  }
}

function updateHategptTimer() {
  if (!hategptState) return;
  const remaining = Math.max(0, Math.ceil((hategptState.endsAt - Date.now()) / 1000));
  hategptTimerEl.textContent = `${remaining}s`;
}

function buildWiresTask() {
  const colors = [...WIRE_COLORS];
  const rightOrder = [...colors].sort(() => Math.random() - 0.5);
  let selectedLeft = null;
  const connected = new Set();

  const wrap = document.createElement("div");
  wrap.className = "wire-task";
  const leftCol = document.createElement("div");
  leftCol.className = "wire-col";
  const rightCol = document.createElement("div");
  rightCol.className = "wire-col";

  colors.forEach((color) => {
    const btn = document.createElement("button");
    btn.className = "wire-dot";
    btn.style.background = color;
    btn.dataset.color = color;
    btn.dataset.side = "left";
    btn.addEventListener("click", () => {
      if (connected.has(color)) return;
      selectedLeft = color;
      leftCol.querySelectorAll(".wire-dot").forEach((d) => d.classList.toggle("selected", d.dataset.color === color));
    });
    leftCol.appendChild(btn);
  });

  rightOrder.forEach((color) => {
    const btn = document.createElement("button");
    btn.className = "wire-dot";
    btn.style.background = color;
    btn.dataset.color = color;
    btn.dataset.side = "right";
    btn.addEventListener("click", () => {
      if (!selectedLeft || connected.has(color)) return;
      if (selectedLeft === color) {
        connected.add(color);
        btn.classList.add("connected");
        leftCol.querySelectorAll(`.wire-dot[data-color="${color}"]`).forEach((d) => d.classList.add("connected"));
        selectedLeft = null;
        leftCol.querySelectorAll(".wire-dot.selected").forEach((d) => d.classList.remove("selected"));
        if (connected.size === colors.length) endHategptEvent(true);
      } else {
        btn.classList.add("wrong");
        setTimeout(() => btn.classList.remove("wrong"), 300);
      }
    });
    rightCol.appendChild(btn);
  });

  wrap.appendChild(leftCol);
  wrap.appendChild(rightCol);
  hategptGameEl.appendChild(wrap);
}

function buildSequenceTask() {
  const seq = Array.from({ length: 5 }, () => Math.floor(Math.random() * 4));
  let playerIndex = 0;
  let showing = true;

  const wrap = document.createElement("div");
  wrap.className = "sequence-task";
  const buttons = [];
  for (let i = 0; i < 4; i++) {
    const btn = document.createElement("button");
    btn.className = "sequence-btn";
    btn.style.background = WIRE_COLORS[i];
    btn.disabled = true;
    btn.addEventListener("click", () => {
      if (showing) return;
      if (i === seq[playerIndex]) {
        btn.classList.add("flash");
        setTimeout(() => btn.classList.remove("flash"), 150);
        playerIndex++;
        if (playerIndex === seq.length) endHategptEvent(true);
      } else {
        playerIndex = 0;
        buttons.forEach((b) => b.classList.add("wrong-flash"));
        setTimeout(() => buttons.forEach((b) => b.classList.remove("wrong-flash")), 300);
      }
    });
    buttons.push(btn);
    wrap.appendChild(btn);
  }
  hategptGameEl.appendChild(wrap);

  let i = 0;
  const playNext = () => {
    if (i >= seq.length) {
      showing = false;
      buttons.forEach((b) => (b.disabled = false));
      return;
    }
    const btn = buttons[seq[i]];
    btn.classList.add("flash");
    setTimeout(() => {
      btn.classList.remove("flash");
      i++;
      setTimeout(playNext, 200);
    }, 400);
  };
  setTimeout(playNext, 500);
}

function buildScannerTask() {
  let attempts = 0;
  const wrap = document.createElement("div");
  wrap.className = "scanner-task";
  const status = document.createElement("div");
  status.className = "scanner-status";
  status.textContent = "Insert card and swipe.";
  const btn = document.createElement("button");
  btn.className = "scanner-btn";
  btn.textContent = "Swipe Card";
  btn.addEventListener("click", () => {
    attempts++;
    if (attempts < 4) {
      status.textContent = `❌ Card not recognized. Try again. (attempt ${attempts})`;
      status.classList.add("scanner-fail");
    } else {
      status.textContent = "✅ Access granted.";
      status.classList.remove("scanner-fail");
      setTimeout(() => endHategptEvent(true), 300);
    }
  });
  wrap.appendChild(status);
  wrap.appendChild(btn);
  hategptGameEl.appendChild(wrap);
}

function showToast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  toastLayer.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function spawnFloatText(x, y, amount) {
  const el = document.createElement("div");
  el.className = "float-text";
  el.textContent = `+${formatNum(amount)}`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  floatLayer.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

burnBtn.addEventListener("click", (e) => {
  const gain = state.perClick * activeMultiplier() * clickDisasterMultiplier() * clickBuffMultiplier();
  gainTokens(gain);
  state.totalClicks += 1;
  state.allTimeClicks = (state.allTimeClicks || 0) + 1;
  if (state.disaster && state.disaster.effect === "total-shutdown") {
    state.disaster.endsAt -= CLICK_RESTART_MS;
  }
  const rect = burnBtn.getBoundingClientRect();
  const parentRect = floatLayer.getBoundingClientRect();
  const x = (e.clientX ?? rect.left + rect.width / 2) - parentRect.left;
  const y = (e.clientY ?? rect.top + rect.height / 2) - parentRect.top;
  spawnFloatText(x, y, gain);
  markDirty();
  render();
});

function performReset() {
  if (!confirm("Reset ALL progress, including rebirths and permanent buffs? This can't be undone.")) return;
  const keepName = state.displayName;
  state = {
    tokens: 0,
    lifetimeTokens: 0,
    perClick: 1,
    owned: {},
    unlocked: {},
    boostsUsed: {},
    activeBoost: null,
    disaster: null,
    disastersSurvived: 0,
    totalClicks: 0,
    fableSurvived: false,
    lastSeenLevel: 0,
    achievements: {},
    rebirths: 0,
    rebirthBuffs: {},
    pendingRebirthChoice: false,
    allTimeClicks: 0,
    allTimeTokensBurned: 0,
    allTimeBoostsUsed: 0,
    bestLevel: 0,
    displayName: keepName,
    hategptThwarted: 0,
    antagonistsThwarted: {},
    outagesSurvived: 0,
    skillPoints: 0,
    skillsUnlocked: { root: true },
  };
  Object.values(categoryEls).forEach((c) => (c.wasUnlocked = null));
  markDirty();
  updateSidebar();
  render();
}

function canRebirth() {
  return currentLevel() >= REBIRTH_MIN_LEVEL;
}

function performRebirth() {
  if (!canRebirth()) return;
  if (!confirm("Rebirth now? You'll lose your current tokens, burners, and unlocks — but keep achievements and permanent buffs, and get to pick one new permanent buff.")) return;
  state.rebirths = (state.rebirths || 0) + 1;
  state.tokens = 0;
  state.lifetimeTokens = 0;
  state.owned = {};
  state.unlocked = {};
  state.boostsUsed = {};
  state.activeBoost = null;
  state.disaster = null;
  state.totalClicks = 0;
  state.lastSeenLevel = 0;
  state.pendingRebirthChoice = true;
  Object.values(categoryEls).forEach((c) => (c.wasUnlocked = null));
  markDirty();
  updateSidebar();
  render();
  showToast(`🌱 Rebirth #${state.rebirths}! Pick your permanent buff.`);
  openStatsModal();
  activateModalTab("rebirth");
  updateRebirthTab();
}

function chooseRebirthBuff(buffId) {
  if (!state.pendingRebirthChoice) return;
  state.rebirthBuffs[buffId] = (state.rebirthBuffs[buffId] || 0) + 1;
  state.pendingRebirthChoice = false;
  markDirty();
  const buff = REBIRTH_BUFFS.find((b) => b.id === buffId);
  showToast(`Buff chosen: ${buff.name}`);
  updateRebirthTab();
  render();
}

function skillNodeById(id) {
  return SKILL_TREE.find((n) => n.id === id);
}

function isSkillUnlockable(node) {
  if (state.skillsUnlocked[node.id]) return false;
  return node.requires.every((reqId) => state.skillsUnlocked[reqId]);
}

function unlockSkillNode(id) {
  const node = skillNodeById(id);
  if (!node || state.skillsUnlocked[id]) return;
  if (!isSkillUnlockable(node)) return;
  if ((state.skillPoints || 0) < node.cost) return;
  state.skillPoints -= node.cost;
  state.skillsUnlocked[id] = true;
  markDirty();
  showToast(`🌳 Skill unlocked: ${node.name}`);
  updateSkillTreeUI();
  render();
}

function skillNodeHTML(id) {
  const node = skillNodeById(id);
  const unlocked = !!state.skillsUnlocked[id];
  const unlockable = isSkillUnlockable(node);
  const affordable = (state.skillPoints || 0) >= node.cost;
  let cls = "";
  if (unlocked) cls = "unlocked";
  else if (!unlockable) cls = "locked-req";
  else if (!affordable) cls = "disabled";
  return `
    <div class="skill-node ${cls}" data-skill="${id}">
      <span class="skill-name">${node.name}</span>
      <span class="skill-desc">${node.desc}</span>
      <span class="skill-cost">${unlocked ? "✓ unlocked" : `${node.cost} pt${node.cost !== 1 ? "s" : ""}`}</span>
    </div>
  `;
}

function buildSkillTreeUI() {
  const wrap = document.getElementById("skillTreeWrap");
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="skill-branches">
      <div class="skill-branch">
        <div class="skill-branch-title">Efficiency</div>
        <div class="skill-pair">${skillNodeHTML("eff1")}${skillNodeHTML("eff2")}</div>
        <div class="skill-pair">${skillNodeHTML("eff3")}${skillNodeHTML("eff4")}</div>
        <div class="skill-single">${skillNodeHTML("eff5")}</div>
      </div>
      <div class="skill-branch">
        <div class="skill-branch-title">Economy</div>
        <div class="skill-pair">${skillNodeHTML("eco1")}${skillNodeHTML("eco2")}</div>
        <div class="skill-pair">${skillNodeHTML("eco3")}${skillNodeHTML("eco4")}</div>
        <div class="skill-single">${skillNodeHTML("eco5")}</div>
      </div>
      <div class="skill-branch">
        <div class="skill-branch-title">Resilience</div>
        <div class="skill-pair">${skillNodeHTML("res1")}${skillNodeHTML("res2")}</div>
        <div class="skill-pair">${skillNodeHTML("res3")}${skillNodeHTML("res4")}</div>
        <div class="skill-single">${skillNodeHTML("res5")}</div>
      </div>
    </div>
    <div class="skill-nexus-wrap">${skillNodeHTML("nexus")}</div>
  `;
  wrap.querySelectorAll(".skill-node").forEach((el) => {
    el.addEventListener("click", () => unlockSkillNode(el.dataset.skill));
  });
}

function updateSkillTreeUI() {
  const header = document.getElementById("skillPointsHeader");
  if (header) header.textContent = `Skill Points: ${state.skillPoints || 0}`;
  buildSkillTreeUI();
}

function updateRebirthTab() {
  const pane = document.getElementById("rebirthPane");
  if (!pane) return;
  if (state.pendingRebirthChoice) {
    pane.innerHTML = `
      <p class="rebirth-note">Pick one permanent buff:</p>
      <div id="buffChoices" class="buff-choice-list"></div>
    `;
    const list = document.getElementById("buffChoices");
    REBIRTH_BUFFS.forEach((b) => {
      const row = document.createElement("div");
      row.className = "buff-choice";
      row.innerHTML = `${iconHTML(b.icon)}<div class="buff-info"><span class="buff-name">${b.name}</span><span class="buff-desc">${b.desc}</span></div>`;
      row.addEventListener("click", () => chooseRebirthBuff(b.id));
      list.appendChild(row);
    });
  } else {
    const eligible = canRebirth();
    const ownedBuffsHtml = REBIRTH_BUFFS.filter((b) => buffStacks(b.id) > 0)
      .map((b) => `<div class="buff-owned-row">${iconHTML(b.icon)}<span>${b.name}</span><span class="buff-stacks">x${buffStacks(b.id)}</span></div>`)
      .join("") || '<div class="sidebar-empty">No permanent buffs chosen yet.</div>';
    pane.innerHTML = `
      <div class="stat-row"><span class="stat-label">Rebirths</span><span class="stat-value">${state.rebirths || 0}</span></div>
      <h3 class="rebirth-subhead">Permanent Buffs</h3>
      <div class="buff-owned-list">${ownedBuffsHtml}</div>
      <p class="rebirth-note">${eligible
        ? "You can rebirth now. This resets your tokens, burners, and unlocks — but you keep achievements and buffs, and get to pick a new one."
        : `Reach Level ${REBIRTH_MIN_LEVEL} to unlock rebirth. (Currently Level ${currentLevel()})`}</p>
      <button id="rebirthBtn" class="settings-btn danger" ${eligible ? "" : "disabled"}>Rebirth</button>
    `;
    document.getElementById("rebirthBtn").addEventListener("click", performRebirth);
  }
}

resetBtn.addEventListener("click", performReset);
modalResetBtn.addEventListener("click", performReset);

function statRows() {
  const boostsTotal = Object.values(state.boostsUsed || {}).reduce((a, b) => a + b, 0);
  const achievementsUnlocked = Object.keys(state.achievements || {}).length;
  const itemsOwned = ALL_ITEMS.filter((it) => ownedCount(it.id) > 0).length;
  const categoriesUnlockedCount = CATEGORIES.filter(categoryUnlocked).length;
  const effectiveCps = totalCps() * activeMultiplier() * cpsCapMultiplier();
  return [
    ["Level", `${currentLevel()} (best ${state.bestLevel || 0})`],
    ["Current tokens", formatNum(state.tokens)],
    ["Lifetime tokens burned (this run)", formatNum(state.lifetimeTokens)],
    ["Lifetime tokens burned (all-time)", formatNum(state.allTimeTokensBurned || 0)],
    ["Burn rate", `${formatNum(effectiveCps)} tokens/sec`],
    ["Total clicks (all-time)", state.allTimeClicks || 0],
    ["Model boosts activated (all-time)", state.allTimeBoostsUsed || 0],
    ["Rebirths", state.rebirths || 0],
    ["Disasters survived", state.disastersSurvived || 0],
    ["Total outages survived", state.outagesSurvived || 0],
    ["Antagonist sabotages thwarted", state.hategptThwarted || 0],
    ["Skill points available", state.skillPoints || 0],
    ["Achievements unlocked", `${achievementsUnlocked} / ${ACHIEVEMENTS.length}`],
    ["Burners owned", `${itemsOwned} / ${ALL_ITEMS.length}`],
    ["Categories unlocked", `${categoriesUnlockedCount} / ${CATEGORIES.length}`],
  ];
}

function updateStatsList() {
  statsList.innerHTML = statRows()
    .map(([label, value]) => `<div class="stat-row"><span class="stat-label">${label}</span><span class="stat-value">${value}</span></div>`)
    .join("");
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}

function pushCloudScore() {
  if (!window.TMCloud) return;
  withTimeout(
    window.TMCloud.saveScore(state.displayName, {
      lifetimeTokens: state.allTimeTokensBurned || 0,
      level: currentLevel(),
      bestLevel: state.bestLevel || 0,
      rebirths: state.rebirths || 0,
    }),
    10000
  ).catch(() => {});
}

async function refreshLeaderboard() {
  if (!window.TMCloud) {
    leaderboardList.innerHTML = '<div class="sidebar-empty">Leaderboard isn\'t available right now.</div>';
    return;
  }
  leaderboardList.innerHTML = '<div class="sidebar-empty">Loading leaderboard…</div>';
  try {
    const entries = await withTimeout(window.TMCloud.fetchLeaderboard(20), 10000);
    const myUid = window.TMCloud.getUid();
    if (entries.length === 0) {
      leaderboardList.innerHTML = '<div class="sidebar-empty">No scores yet — be the first to save one.</div>';
      return;
    }
    leaderboardList.innerHTML = entries
      .map((e, i) => `
        <div class="leaderboard-row${e.uid === myUid ? " me" : ""}">
          <span class="leaderboard-rank">#${i + 1}</span>
          <span class="leaderboard-name">${(e.displayName || "Anonymous Burner").replace(/</g, "&lt;")}</span>
          <span class="leaderboard-score">${formatNum(e.lifetimeTokens || 0)}</span>
        </div>
      `)
      .join("");
  } catch (err) {
    leaderboardList.innerHTML = '<div class="sidebar-empty">Couldn\'t reach the leaderboard right now — try again in a moment.</div>';
  }
}

saveNameBtn.addEventListener("click", () => {
  const name = displayNameInput.value.trim();
  if (!name) return;
  state.displayName = name;
  markDirty();
  save();
  pushCloudScore();
  showToast("Leaderboard name saved.");
});

function openStatsModal() {
  statsModal.classList.add("open");
  updateStatsList();
  updateRebirthTab();
  updateSkillTreeUI();
  displayNameInput.value = state.displayName || "";
}

function closeStatsModal() {
  statsModal.classList.remove("open");
}

function activateModalTab(tabName) {
  document.querySelectorAll(".modal-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
  document.querySelectorAll(".modal-pane").forEach((p) => p.classList.toggle("active", p.dataset.pane === tabName));
}

statsToggle.addEventListener("click", openStatsModal);
modalClose.addEventListener("click", closeStatsModal);
statsModal.addEventListener("click", (e) => {
  if (e.target === statsModal) closeStatsModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && statsModal.classList.contains("open")) closeStatsModal();
});

document.querySelectorAll(".modal-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activateModalTab(tab.dataset.tab);
    if (tab.dataset.tab === "rebirth") updateRebirthTab();
    if (tab.dataset.tab === "leaderboard") refreshLeaderboard();
    if (tab.dataset.tab === "skills") updateSkillTreeUI();
  });
});

exportSaveBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "tokenmaxer-save.json";
  a.click();
  URL.revokeObjectURL(url);
});

importSaveBtn.addEventListener("click", () => importSaveInput.click());
importSaveInput.addEventListener("change", () => {
  const file = importSaveInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (typeof parsed.tokens !== "number") throw new Error("Not a TokenMaxer save file.");
      state = { ...state, ...parsed };
      Object.values(categoryEls).forEach((c) => (c.wasUnlocked = null));
      markDirty();
      save();
      updateSidebar();
      render();
      showToast("Save imported.");
    } catch (err) {
      showToast("Could not import that file — not a valid save.");
    }
  };
  reader.readAsText(file);
  importSaveInput.value = "";
});

buyModeBar.querySelectorAll(".buy-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const raw = btn.dataset.amount;
    buyMode = raw === "max" ? "max" : Number(raw);
    buyModeBar.querySelectorAll(".buy-mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

const burnPanelHome = { parent: burnPanel.parentElement, next: burnPanel.nextElementSibling };
let pipWindow = null;

function restoreBurnPanel() {
  if (burnPanelHome.next) {
    burnPanelHome.parent.insertBefore(burnPanel, burnPanelHome.next);
  } else {
    burnPanelHome.parent.appendChild(burnPanel);
  }
  burnPanelPlaceholder.classList.remove("visible");
  pipWindow = null;
  render();
}

async function openMiniPlayer() {
  if (pipWindow) return;
  if (window.documentPictureInPicture) {
    try {
      pipWindow = await window.documentPictureInPicture.requestPictureInPicture({ width: 300, height: 360 });
    } catch (err) {
      pipWindow = null;
    }
    if (pipWindow) {
      [...document.styleSheets].forEach((sheet) => {
        if (!sheet.href) return;
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = sheet.href;
        pipWindow.document.head.appendChild(link);
      });
      pipWindow.document.title = "TokenMaxer Mini";
      pipWindow.document.body.classList.add("mini-mode");
      pipWindow.document.body.appendChild(burnPanel);
      burnPanelPlaceholder.classList.add("visible");
      pipWindow.addEventListener("pagehide", restoreBurnPanel, { once: true });
      return;
    }
  }
  window.open(`${location.pathname}?mini=1`, "tokenmaxerMini", "width=300,height=380,resizable=yes,popup=yes");
}

miniPlayerToggle.addEventListener("click", openMiniPlayer);
bringBackBtn.addEventListener("click", () => {
  if (pipWindow) pipWindow.close();
});

setInterval(() => {
  checkBoost();
  checkDisaster();
  checkHategptTimeout();
  maybeTriggerHategpt();
  const cps = totalCps();
  if (cps > 0) {
    gainTokens((cps / 10) * activeMultiplier() * cpsCapMultiplier());
    markDirty();
  }
  state.bestLevel = Math.max(state.bestLevel || 0, currentLevel());
  checkLevelUp();
  checkAchievements();
  updateHategptTimer();
  render();
}, 100);

setInterval(save, 15000);
setInterval(pushCloudScore, 60000);
window.addEventListener("beforeunload", save);

load();
buildShopCategories();
buildModels();
buildAchievements();
updateSidebar();
render();
