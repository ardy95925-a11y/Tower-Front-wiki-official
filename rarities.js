const RARITIES = [
  // TIER 1 - COMMON (1 in 2)
  { id: 1, name: "Common", chance: 2, color: "#aaaaaa", textColor: "#cccccc", glow: "rgba(170,170,170,0.3)", font: "'Rajdhani', sans-serif", animation: "none", cardEffect: "none", bg: "#1a1a1a" },
  { id: 2, name: "Dull", chance: 3, color: "#999999", textColor: "#bbbbbb", glow: "rgba(150,150,150,0.3)", font: "'Rajdhani', sans-serif", animation: "none", cardEffect: "none", bg: "#1a1a1a" },
  { id: 3, name: "Worn", chance: 4, color: "#887766", textColor: "#aa9988", glow: "rgba(136,119,102,0.3)", font: "'Rajdhani', sans-serif", animation: "none", cardEffect: "none", bg: "#1a1a1a" },
  { id: 4, name: "Faded", chance: 5, color: "#7a8a9a", textColor: "#9aabb c", glow: "rgba(122,138,154,0.3)", font: "'Rajdhani', sans-serif", animation: "none", cardEffect: "none", bg: "#1a1a1a" },
  { id: 5, name: "Plain", chance: 5, color: "#b0a090", textColor: "#c8b8a8", glow: "rgba(176,160,144,0.3)", font: "'Rajdhani', sans-serif", animation: "none", cardEffect: "none", bg: "#1a1a1a" },

  // TIER 2 - UNCOMMON (1 in 10)
  { id: 6, name: "Uncommon", chance: 10, color: "#44bb44", textColor: "#66dd66", glow: "rgba(68,187,68,0.4)", font: "'Exo 2', sans-serif", animation: "pulse-green", cardEffect: "none", bg: "#0d1a0d" },
  { id: 7, name: "Forest", chance: 12, color: "#228833", textColor: "#44aa55", glow: "rgba(34,136,51,0.4)", font: "'Exo 2', sans-serif", animation: "pulse-green", cardEffect: "none", bg: "#0a150a" },
  { id: 8, name: "Verdant", chance: 15, color: "#33cc55", textColor: "#55ee77", glow: "rgba(51,204,85,0.4)", font: "'Exo 2', sans-serif", animation: "pulse-green", cardEffect: "none", bg: "#0d1a0d" },
  { id: 9, name: "Mossy", chance: 18, color: "#5a8a3a", textColor: "#7aaa5a", glow: "rgba(90,138,58,0.4)", font: "'Exo 2', sans-serif", animation: "none", cardEffect: "none", bg: "#0d1a0d" },
  { id: 10, name: "Leafy", chance: 20, color: "#66bb44", textColor: "#88dd66", glow: "rgba(102,187,68,0.4)", font: "'Exo 2', sans-serif", animation: "none", cardEffect: "none", bg: "#0d1a0d" },

  // TIER 3 - RARE (1 in 50)
  { id: 11, name: "Rare", chance: 50, color: "#4488ff", textColor: "#88aaff", glow: "rgba(68,136,255,0.5)", font: "'Orbitron', sans-serif", animation: "pulse-blue", cardEffect: "shimmer", bg: "#0a0d1a" },
  { id: 12, name: "Azure", chance: 60, color: "#2266dd", textColor: "#6699ff", glow: "rgba(34,102,221,0.5)", font: "'Orbitron', sans-serif", animation: "pulse-blue", cardEffect: "shimmer", bg: "#080d1a" },
  { id: 13, name: "Sapphire", chance: 75, color: "#1144cc", textColor: "#4477ee", glow: "rgba(17,68,204,0.5)", font: "'Orbitron', sans-serif", animation: "pulse-blue", cardEffect: "shimmer", bg: "#080a1a" },
  { id: 14, name: "Cobalt", chance: 80, color: "#0055cc", textColor: "#3388ff", glow: "rgba(0,85,204,0.5)", font: "'Orbitron', sans-serif", animation: "pulse-blue", cardEffect: "none", bg: "#080a1a" },
  { id: 15, name: "Steel", chance: 90, color: "#5577aa", textColor: "#7799cc", glow: "rgba(85,119,170,0.5)", font: "'Orbitron', sans-serif", animation: "none", cardEffect: "none", bg: "#0d0f1a" },

  // TIER 4 - EPIC (1 in 200)
  { id: 16, name: "Epic", chance: 200, color: "#aa44ff", textColor: "#cc88ff", glow: "rgba(170,68,255,0.6)", font: "'Cinzel', serif", animation: "pulse-purple", cardEffect: "shimmer", bg: "#0d0a1a" },
  { id: 17, name: "Arcane", chance: 250, color: "#882299", textColor: "#bb55cc", glow: "rgba(136,34,153,0.6)", font: "'Cinzel', serif", animation: "pulse-purple", cardEffect: "shimmer", bg: "#0d091a" },
  { id: 18, name: "Mystic", chance: 300, color: "#cc55ff", textColor: "#ee88ff", glow: "rgba(204,85,255,0.6)", font: "'Cinzel', serif", animation: "float", cardEffect: "shimmer", bg: "#0f0a1a" },
  { id: 19, name: "Void", chance: 350, color: "#440077", textColor: "#8833bb", glow: "rgba(68,0,119,0.6)", font: "'Cinzel', serif", animation: "pulse-purple", cardEffect: "none", bg: "#080514" },
  { id: 20, name: "Shadow", chance: 400, color: "#6600aa", textColor: "#9933cc", glow: "rgba(102,0,170,0.6)", font: "'Cinzel', serif", animation: "float", cardEffect: "none", bg: "#0a0814" },

  // TIER 5 - LEGENDARY (1 in 1000)
  { id: 21, name: "Legendary", chance: 1000, color: "#ffaa00", textColor: "#ffcc44", glow: "rgba(255,170,0,0.7)", font: "'Uncial Antiqua', serif", animation: "golden-pulse", cardEffect: "golden-shimmer", bg: "#1a1200" },
  { id: 22, name: "Solar", chance: 1200, color: "#ff8800", textColor: "#ffaa33", glow: "rgba(255,136,0,0.7)", font: "'Uncial Antiqua', serif", animation: "golden-pulse", cardEffect: "golden-shimmer", bg: "#1a0e00" },
  { id: 23, name: "Infernal", chance: 1500, color: "#ff4400", textColor: "#ff7733", glow: "rgba(255,68,0,0.7)", font: "'Uncial Antiqua', serif", animation: "fire-pulse", cardEffect: "fire-shimmer", bg: "#1a0800" },
  { id: 24, name: "Volcanic", chance: 1800, color: "#cc3300", textColor: "#ee5522", glow: "rgba(204,51,0,0.7)", font: "'Uncial Antiqua', serif", animation: "fire-pulse", cardEffect: "fire-shimmer", bg: "#150600" },
  { id: 25, name: "Sunfire", chance: 2000, color: "#ffcc00", textColor: "#ffee44", glow: "rgba(255,204,0,0.8)", font: "'Uncial Antiqua', serif", animation: "golden-pulse", cardEffect: "golden-shimmer", bg: "#1a1400" },

  // TIER 6 - ICE (1 in 2500)
  { id: 26, name: "Glacial", chance: 2500, color: "#88ddff", textColor: "#bbeeFF", glow: "rgba(136,221,255,0.7)", font: "'Poiret One', sans-serif", animation: "ice-shimmer", cardEffect: "ice-effect", bg: "#071520" },
  { id: 27, name: "Frost", chance: 3000, color: "#aaddff", textColor: "#cceeff", glow: "rgba(170,221,255,0.7)", font: "'Poiret One', sans-serif", animation: "ice-shimmer", cardEffect: "ice-effect", bg: "#071520" },
  { id: 28, name: "Blizzard", chance: 3500, color: "#ccffff", textColor: "#eeffff", glow: "rgba(204,255,255,0.8)", font: "'Poiret One', sans-serif", animation: "ice-shimmer", cardEffect: "ice-effect", bg: "#071820" },
  { id: 29, name: "Arctic", chance: 4000, color: "#55ccff", textColor: "#88ddff", glow: "rgba(85,204,255,0.7)", font: "'Poiret One', sans-serif", animation: "ice-shimmer", cardEffect: "ice-effect", bg: "#051520" },
  { id: 30, name: "Permafrost", chance: 5000, color: "#33bbff", textColor: "#66ccff", glow: "rgba(51,187,255,0.8)", font: "'Poiret One', sans-serif", animation: "ice-shimmer", cardEffect: "ice-effect", bg: "#051218" },

  // TIER 7 - CELESTIAL (1 in 7500)
  { id: 31, name: "Celestial", chance: 7500, color: "#ffffaa", textColor: "#ffffcc", glow: "rgba(255,255,170,0.8)", font: "'IM Fell English', serif", animation: "celestial-glow", cardEffect: "star-shimmer", bg: "#0f0f1a" },
  { id: 32, name: "Starborn", chance: 8000, color: "#ffeeaa", textColor: "#fff5cc", glow: "rgba(255,238,170,0.8)", font: "'IM Fell English', serif", animation: "celestial-glow", cardEffect: "star-shimmer", bg: "#0f0f1a" },
  { id: 33, name: "Cosmic", chance: 9000, color: "#ddaaff", textColor: "#eebbff", glow: "rgba(221,170,255,0.8)", font: "'IM Fell English', serif", animation: "celestial-glow", cardEffect: "star-shimmer", bg: "#0d0a1a" },
  { id: 34, name: "Nebula", chance: 10000, color: "#ff88cc", textColor: "#ffaadd", glow: "rgba(255,136,204,0.8)", font: "'IM Fell English', serif", animation: "celestial-glow", cardEffect: "star-shimmer", bg: "#1a0d14" },
  { id: 35, name: "Galactic", chance: 12000, color: "#88ffcc", textColor: "#aaffdd", glow: "rgba(136,255,204,0.8)", font: "'IM Fell English', serif", animation: "celestial-glow", cardEffect: "star-shimmer", bg: "#0a1a14" },

  // TIER 8 - ETHEREAL (1 in 15000)
  { id: 36, name: "Ethereal", chance: 15000, color: "#ffffff", textColor: "#ffffff", glow: "rgba(255,255,255,0.9)", font: "'Philosopher', serif", animation: "ethereal-pulse", cardEffect: "ethereal-effect", bg: "#0f0f0f" },
  { id: 37, name: "Spirit", chance: 17000, color: "#eeeeff", textColor: "#ffffff", glow: "rgba(238,238,255,0.9)", font: "'Philosopher', serif", animation: "ethereal-pulse", cardEffect: "ethereal-effect", bg: "#0f0f14" },
  { id: 38, name: "Phantom", chance: 20000, color: "#ccddff", textColor: "#ddeeff", glow: "rgba(204,221,255,0.9)", font: "'Philosopher', serif", animation: "ethereal-pulse", cardEffect: "ethereal-effect", bg: "#0a0d1a" },
  { id: 39, name: "Wraith", chance: 22000, color: "#aabbdd", textColor: "#ccddee", glow: "rgba(170,187,221,0.9)", font: "'Philosopher', serif", animation: "ethereal-pulse", cardEffect: "ethereal-effect", bg: "#0a0c18" },
  { id: 40, name: "Specter", chance: 25000, color: "#99aabb", textColor: "#bbccdd", glow: "rgba(153,170,187,0.9)", font: "'Philosopher', serif", animation: "ethereal-pulse", cardEffect: "ethereal-effect", bg: "#0a0c14" },

  // TIER 9 - DIVINE (1 in 50000)
  { id: 41, name: "Divine", chance: 50000, color: "#ffffdd", textColor: "#ffffff", glow: "rgba(255,255,221,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#1a1a00" },
  { id: 42, name: "Holy", chance: 60000, color: "#fff5aa", textColor: "#ffffd0", glow: "rgba(255,245,170,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#1a1800" },
  { id: 43, name: "Sacred", chance: 75000, color: "#ffeecc", textColor: "#fff5e0", glow: "rgba(255,238,204,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#1a1500" },
  { id: 44, name: "Blessed", chance: 80000, color: "#ffdd99", textColor: "#ffeebb", glow: "rgba(255,221,153,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#1a1200" },
  { id: 45, name: "Hallowed", chance: 100000, color: "#fffaaa", textColor: "#ffffc8", glow: "rgba(255,250,170,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#1a1a00" },

  // TIER 10 - STORM (1 in 5000)
  { id: 46, name: "Storm", chance: 5000, color: "#aaaaff", textColor: "#ccccff", glow: "rgba(170,170,255,0.8)", font: "'Russo One', sans-serif", animation: "lightning", cardEffect: "lightning-effect", bg: "#0a0a1a" },
  { id: 47, name: "Thunder", chance: 5500, color: "#8888ee", textColor: "#aaaaff", glow: "rgba(136,136,238,0.8)", font: "'Russo One', sans-serif", animation: "lightning", cardEffect: "lightning-effect", bg: "#0a0a18" },
  { id: 48, name: "Tempest", chance: 6000, color: "#6666cc", textColor: "#8888ee", glow: "rgba(102,102,204,0.8)", font: "'Russo One', sans-serif", animation: "lightning", cardEffect: "lightning-effect", bg: "#080818" },
  { id: 49, name: "Cyclone", chance: 6500, color: "#9999ff", textColor: "#bbbbff", glow: "rgba(153,153,255,0.8)", font: "'Russo One', sans-serif", animation: "lightning", cardEffect: "lightning-effect", bg: "#0a0a1a" },
  { id: 50, name: "Maelstrom", chance: 7000, color: "#7777dd", textColor: "#9999ff", glow: "rgba(119,119,221,0.8)", font: "'Russo One', sans-serif", animation: "lightning", cardEffect: "lightning-effect", bg: "#080818" },

  // TIER 11 - NATURE (1 in 500)
  { id: 51, name: "Nature", chance: 500, color: "#88ff44", textColor: "#aaff66", glow: "rgba(136,255,68,0.6)", font: "'Comfortaa', sans-serif", animation: "nature-grow", cardEffect: "none", bg: "#0a1a05" },
  { id: 52, name: "Bloom", chance: 600, color: "#ff88aa", textColor: "#ffaabb", glow: "rgba(255,136,170,0.6)", font: "'Comfortaa', sans-serif", animation: "nature-grow", cardEffect: "none", bg: "#1a0810" },
  { id: 53, name: "Petal", chance: 700, color: "#ffaacc", textColor: "#ffccdd", glow: "rgba(255,170,204,0.6)", font: "'Comfortaa', sans-serif", animation: "nature-grow", cardEffect: "none", bg: "#1a0a14" },
  { id: 54, name: "Vine", chance: 750, color: "#55aa22", textColor: "#77cc44", glow: "rgba(85,170,34,0.6)", font: "'Comfortaa', sans-serif", animation: "nature-grow", cardEffect: "none", bg: "#0a1a05" },
  { id: 55, name: "Thorn", chance: 800, color: "#aa5544", textColor: "#cc7766", glow: "rgba(170,85,68,0.6)", font: "'Comfortaa', sans-serif", animation: "none", cardEffect: "none", bg: "#150a08" },

  // TIER 12 - OCEAN (1 in 1500)
  { id: 56, name: "Ocean", chance: 1500, color: "#0088cc", textColor: "#33aaee", glow: "rgba(0,136,204,0.7)", font: "'Quicksand', sans-serif", animation: "wave", cardEffect: "wave-effect", bg: "#040f1a" },
  { id: 57, name: "Abyssal", chance: 2000, color: "#004466", textColor: "#006688", glow: "rgba(0,68,102,0.7)", font: "'Quicksand', sans-serif", animation: "wave", cardEffect: "wave-effect", bg: "#030a10" },
  { id: 58, name: "Coral", chance: 2200, color: "#ff6644", textColor: "#ff8866", glow: "rgba(255,102,68,0.7)", font: "'Quicksand', sans-serif", animation: "wave", cardEffect: "none", bg: "#1a0a07" },
  { id: 59, name: "Tide", chance: 2300, color: "#0099bb", textColor: "#22bbdd", glow: "rgba(0,153,187,0.7)", font: "'Quicksand', sans-serif", animation: "wave", cardEffect: "wave-effect", bg: "#040f14" },
  { id: 60, name: "Deep Sea", chance: 2500, color: "#003355", textColor: "#005577", glow: "rgba(0,51,85,0.7)", font: "'Quicksand', sans-serif", animation: "wave", cardEffect: "wave-effect", bg: "#020810" },

  // TIER 13 - LAVA (1 in 3000)
  { id: 61, name: "Lava", chance: 3000, color: "#ff5500", textColor: "#ff7722", glow: "rgba(255,85,0,0.8)", font: "'Black Ops One', sans-serif", animation: "lava-pulse", cardEffect: "fire-shimmer", bg: "#1a0500" },
  { id: 62, name: "Magma", chance: 3500, color: "#dd3300", textColor: "#ff5522", glow: "rgba(221,51,0,0.8)", font: "'Black Ops One', sans-serif", animation: "lava-pulse", cardEffect: "fire-shimmer", bg: "#180400" },
  { id: 63, name: "Ember", chance: 4000, color: "#ff7700", textColor: "#ff9933", glow: "rgba(255,119,0,0.8)", font: "'Black Ops One', sans-serif", animation: "lava-pulse", cardEffect: "fire-shimmer", bg: "#1a0700" },
  { id: 64, name: "Cinder", chance: 4500, color: "#cc4400", textColor: "#ee6622", glow: "rgba(204,68,0,0.8)", font: "'Black Ops One', sans-serif", animation: "lava-pulse", cardEffect: "none", bg: "#160500" },
  { id: 65, name: "Pyroclasm", chance: 5000, color: "#ff3300", textColor: "#ff6644", glow: "rgba(255,51,0,0.9)", font: "'Black Ops One', sans-serif", animation: "lava-pulse", cardEffect: "fire-shimmer", bg: "#1a0300" },

  // TIER 14 - GALAXY (1 in 20000)
  { id: 66, name: "Galaxy", chance: 20000, color: "#ff66ff", textColor: "#ff99ff", glow: "rgba(255,102,255,0.9)", font: "'Josefin Sans', sans-serif", animation: "galaxy-spin", cardEffect: "galaxy-effect", bg: "#0f000f" },
  { id: 67, name: "Nebular", chance: 22000, color: "#cc44cc", textColor: "#ee66ee", glow: "rgba(204,68,204,0.9)", font: "'Josefin Sans', sans-serif", animation: "galaxy-spin", cardEffect: "galaxy-effect", bg: "#0d000d" },
  { id: 68, name: "Pulsar", chance: 25000, color: "#ff44aa", textColor: "#ff77cc", glow: "rgba(255,68,170,0.9)", font: "'Josefin Sans', sans-serif", animation: "galaxy-spin", cardEffect: "galaxy-effect", bg: "#1a0010" },
  { id: 69, name: "Quasar", chance: 30000, color: "#aa44ff", textColor: "#cc77ff", glow: "rgba(170,68,255,0.9)", font: "'Josefin Sans', sans-serif", animation: "galaxy-spin", cardEffect: "galaxy-effect", bg: "#0d001a" },
  { id: 70, name: "Supernova", chance: 35000, color: "#ff8800", textColor: "#ffaa33", glow: "rgba(255,136,0,1.0)", font: "'Josefin Sans', sans-serif", animation: "galaxy-spin", cardEffect: "supernova-effect", bg: "#1a0800" },

  // TIER 15 - CRYSTAL (1 in 1000)
  { id: 71, name: "Crystal", chance: 1000, color: "#88ffee", textColor: "#aaffff", glow: "rgba(136,255,238,0.7)", font: "'Raleway', sans-serif", animation: "crystal-refract", cardEffect: "crystal-effect", bg: "#051a18" },
  { id: 72, name: "Quartz", chance: 1200, color: "#ffddee", textColor: "#ffeef5", glow: "rgba(255,221,238,0.7)", font: "'Raleway', sans-serif", animation: "crystal-refract", cardEffect: "crystal-effect", bg: "#1a0f14" },
  { id: 73, name: "Amethyst", chance: 1500, color: "#cc88ff", textColor: "#ddaaff", glow: "rgba(204,136,255,0.7)", font: "'Raleway', sans-serif", animation: "crystal-refract", cardEffect: "crystal-effect", bg: "#100a1a" },
  { id: 74, name: "Topaz", chance: 1800, color: "#ffcc66", textColor: "#ffddaa", glow: "rgba(255,204,102,0.7)", font: "'Raleway', sans-serif", animation: "crystal-refract", cardEffect: "crystal-effect", bg: "#1a1205" },
  { id: 75, name: "Obsidian", chance: 2000, color: "#553366", textColor: "#775588", glow: "rgba(85,51,102,0.7)", font: "'Raleway', sans-serif", animation: "none", cardEffect: "crystal-effect", bg: "#0a0810" },

  // TIER 16 - SHADOW RARE (1 in 8000)
  { id: 76, name: "Nightfall", chance: 8000, color: "#222244", textColor: "#5555aa", glow: "rgba(85,85,170,0.8)", font: "'Playfair Display', serif", animation: "shadow-drift", cardEffect: "shadow-effect", bg: "#050508" },
  { id: 77, name: "Umbra", chance: 9000, color: "#110022", textColor: "#442266", glow: "rgba(68,34,102,0.8)", font: "'Playfair Display', serif", animation: "shadow-drift", cardEffect: "shadow-effect", bg: "#050508" },
  { id: 78, name: "Eclipse", chance: 10000, color: "#331144", textColor: "#662288", glow: "rgba(102,34,136,0.8)", font: "'Playfair Display', serif", animation: "shadow-drift", cardEffect: "shadow-effect", bg: "#080508" },
  { id: 79, name: "Abyss", chance: 11000, color: "#000033", textColor: "#333377", glow: "rgba(51,51,119,0.8)", font: "'Playfair Display', serif", animation: "shadow-drift", cardEffect: "shadow-effect", bg: "#030308" },
  { id: 80, name: "Nether", chance: 12000, color: "#110011", textColor: "#441144", glow: "rgba(68,17,68,0.8)", font: "'Playfair Display', serif", animation: "shadow-drift", cardEffect: "shadow-effect", bg: "#050305" },

  // TIER 17 - RAINBOW (1 in 40000)
  { id: 81, name: "Rainbow", chance: 40000, color: "#ff0000", textColor: "#ffffff", glow: "rgba(255,255,255,0.9)", font: "'Pacifico', cursive", animation: "rainbow", cardEffect: "rainbow-effect", bg: "#0f0f0f" },
  { id: 82, name: "Prism", chance: 45000, color: "#ff8800", textColor: "#ffffff", glow: "rgba(255,255,255,0.9)", font: "'Pacifico', cursive", animation: "rainbow", cardEffect: "rainbow-effect", bg: "#0f0f0f" },
  { id: 83, name: "Chromatic", chance: 50000, color: "#ffff00", textColor: "#ffffff", glow: "rgba(255,255,255,0.9)", font: "'Pacifico', cursive", animation: "rainbow", cardEffect: "rainbow-effect", bg: "#0f0f0f" },
  { id: 84, name: "Spectrum", chance: 55000, color: "#00ff00", textColor: "#ffffff", glow: "rgba(255,255,255,0.9)", font: "'Pacifico', cursive", animation: "rainbow", cardEffect: "rainbow-effect", bg: "#0f0f0f" },
  { id: 85, name: "Iridescent", chance: 60000, color: "#0000ff", textColor: "#ffffff", glow: "rgba(255,255,255,0.9)", font: "'Pacifico', cursive", animation: "rainbow", cardEffect: "rainbow-effect", bg: "#0f0f0f" },

  // TIER 18 - ULTRA RARE (1 in 100000+)
  { id: 86, name: "Godly", chance: 100000, color: "#ffffff", textColor: "#ffffff", glow: "rgba(255,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#0a0a0a" },
  { id: 87, name: "Transcendent", chance: 150000, color: "#ffffaa", textColor: "#ffffff", glow: "rgba(255,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "divine-effect", bg: "#0f0f00" },
  { id: 88, name: "Omnipotent", chance: 200000, color: "#ffaaff", textColor: "#ffffff", glow: "rgba(255,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "rainbow", cardEffect: "rainbow-effect", bg: "#0f000f" },
  { id: 89, name: "Eternal", chance: 250000, color: "#aaffff", textColor: "#ffffff", glow: "rgba(255,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "celestial-glow", cardEffect: "divine-effect", bg: "#000f0f" },
  { id: 90, name: "Absolute", chance: 300000, color: "#ffffff", textColor: "#ffffff", glow: "rgba(255,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "supernova-effect", bg: "#050505" },

  // TIER 19 - EXOTIC (varied)
  { id: 91, name: "Candy", chance: 400, color: "#ff66bb", textColor: "#ffaadd", glow: "rgba(255,102,187,0.6)", font: "'Pacifico', cursive", animation: "bounce", cardEffect: "none", bg: "#1a0a14" },
  { id: 92, name: "Toxic", chance: 600, color: "#99ff00", textColor: "#bbff33", glow: "rgba(153,255,0,0.7)", font: "'Russo One', sans-serif", animation: "toxic-pulse", cardEffect: "none", bg: "#0a1a00" },
  { id: 93, name: "Neon", chance: 800, color: "#00ffcc", textColor: "#33ffdd", glow: "rgba(0,255,204,0.8)", font: "'Orbitron', sans-serif", animation: "neon-flicker", cardEffect: "neon-effect", bg: "#001a14" },
  { id: 94, name: "Plasma", chance: 4000, color: "#ff00ff", textColor: "#ff44ff", glow: "rgba(255,0,255,0.9)", font: "'Orbitron', sans-serif", animation: "plasma-pulse", cardEffect: "plasma-effect", bg: "#1a001a" },
  { id: 95, name: "Antimatter", chance: 30000, color: "#000000", textColor: "#ffffff", glow: "rgba(255,255,255,0.8)", font: "'Orbitron', sans-serif", animation: "antimatter", cardEffect: "antimatter-effect", bg: "#000000" },

  // TIER 20 - MYTHIC (1 in 500000+)
  { id: 96, name: "Mythic", chance: 500000, color: "#ff0088", textColor: "#ff44aa", glow: "rgba(255,0,136,1.0)", font: "'Cinzel Decorative', serif", animation: "mythic-burst", cardEffect: "mythic-effect", bg: "#1a000a" },
  { id: 97, name: "Primordial", chance: 750000, color: "#8800ff", textColor: "#aa44ff", glow: "rgba(136,0,255,1.0)", font: "'Cinzel Decorative', serif", animation: "mythic-burst", cardEffect: "mythic-effect", bg: "#0a001a" },
  { id: 98, name: "Omniversal", chance: 1000000, color: "#00ffff", textColor: "#44ffff", glow: "rgba(0,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "rainbow", cardEffect: "mythic-effect", bg: "#001a1a" },
  { id: 99, name: "The One", chance: 2000000, color: "#ffffff", textColor: "#ffffff", glow: "rgba(255,255,255,1.0)", font: "'Cinzel Decorative', serif", animation: "divine-radiance", cardEffect: "mythic-effect", bg: "#080808" },
  { id: 100, name: "??????????", chance: 5000000, color: "#ff00ff", textColor: "#ff00ff", glow: "rgba(255,0,255,1.0)", font: "'Cinzel Decorative', serif", animation: "rainbow", cardEffect: "mythic-effect", bg: "#0f000f" },
];

function rollRarity() {
  const totalWeight = RARITIES.reduce((sum, r) => sum + (1 / r.chance), 0);
  let rand = Math.random() * totalWeight;
  for (let r of RARITIES) {
    rand -= (1 / r.chance);
    if (rand <= 0) return r;
  }
  return RARITIES[0];
}

function formatChance(chance) {
  if (chance >= 1000000) return `1 in ${(chance/1000000).toFixed(1)}M`;
  if (chance >= 1000) return `1 in ${(chance/1000).toFixed(0)}K`;
  return `1 in ${chance}`;
}
