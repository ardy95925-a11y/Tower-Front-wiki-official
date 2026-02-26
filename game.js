let totalRolls = 0;
let rolling = false;
let inventory = {};
let recentRolls = [];

// Load from localStorage
function loadSave() {
  try {
    const saved = localStorage.getItem('rng_save');
    if (saved) {
      const data = JSON.parse(saved);
      totalRolls = data.totalRolls || 0;
      inventory = data.inventory || {};
    }
  } catch(e) {}
}

function saveData() {
  try {
    localStorage.setItem('rng_save', JSON.stringify({ totalRolls, inventory }));
  } catch(e) {}
}

// Create starfield
function createStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2 + 0.5;
    s.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;top:${Math.random()*100}%;
      --dur:${2+Math.random()*4}s;
      animation-delay:${Math.random()*4}s;
      opacity:${0.1+Math.random()*0.5};
    `;
    container.appendChild(s);
  }
}

// Get animation class/style for result text
function getAnimStyle(rarity) {
  const anim = rarity.animation;
  if (anim === 'none') return '';
  return `animation: ${anim} ${animDuration(anim)} ease-in-out infinite;`;
}

function animDuration(anim) {
  const durations = {
    'pulse-green': '1.5s', 'pulse-blue': '1.5s', 'pulse-purple': '1.2s',
    'golden-pulse': '1s', 'fire-pulse': '0.8s', 'ice-shimmer': '2s',
    'celestial-glow': '2s', 'ethereal-pulse': '2.5s', 'divine-radiance': '1.5s',
    'lightning': '0.6s', 'nature-grow': '2s', 'wave': '1.5s',
    'lava-pulse': '1s', 'galaxy-spin': '4s', 'crystal-refract': '3s',
    'shadow-drift': '4s', 'rainbow': '3s', 'float': '2s', 'bounce': '1s',
    'toxic-pulse': '1.5s', 'neon-flicker': '2.5s', 'plasma-pulse': '2s',
    'antimatter': '3s', 'mythic-burst': '1.5s',
  };
  return durations[anim] || '2s';
}

function getCardEffectClass(rarity) {
  const e = rarity.cardEffect;
  if (e === 'none') return '';
  return `card-${e}`;
}

// ROLL LOGIC
async function doRoll() {
  if (rolling) return;
  rolling = true;
  const btn = document.getElementById('roll-btn');
  btn.disabled = true;
  btn.classList.add('rolling');

  const resultText = document.getElementById('result-text');
  const resultBg = document.getElementById('result-bg');
  const resultSub = document.getElementById('result-sub');

  // Slot machine animation - cycle through fake rarities
  const spins = 14 + Math.floor(Math.random() * 8);
  const fakeRarities = [
    { name: 'Common', color: '#aaaaaa', font: "'Rajdhani', sans-serif" },
    { name: 'Rare', color: '#4488ff', font: "'Orbitron', sans-serif" },
    { name: 'Epic', color: '#aa44ff', font: "'Cinzel', serif" },
    { name: 'Uncommon', color: '#44bb44', font: "'Exo 2', sans-serif" },
    { name: 'Legendary', color: '#ffaa00', font: "'Uncial Antiqua', serif" },
    { name: 'Ice', color: '#88ddff', font: "'Poiret One', sans-serif" },
    { name: 'Divine', color: '#ffffdd', font: "'Cinzel Decorative', serif" },
    { name: 'Storm', color: '#aaaaff', font: "'Russo One', sans-serif" },
  ];

  for (let i = 0; i < spins; i++) {
    const delay = i < spins - 4 ? 80 : 80 + (i - (spins-4)) * 60;
    await new Promise(r => setTimeout(r, delay));
    const fake = fakeRarities[i % fakeRarities.length];
    resultText.style.color = fake.color;
    resultText.style.fontFamily = fake.font;
    resultText.style.textShadow = `0 0 20px ${fake.color}`;
    resultText.classList.add('spinning');
    resultText.textContent = fake.name;
    resultText.addEventListener('animationend', () => resultText.classList.remove('spinning'), { once: true });
    resultBg.style.boxShadow = `inset 0 0 30px ${fake.color}22`;
  }

  // Final result
  const result = rollRarity();
  totalRolls++;

  // Add to inventory
  if (!inventory[result.id]) inventory[result.id] = 0;
  inventory[result.id]++;
  saveData();

  // Recent rolls
  recentRolls.unshift(result);
  if (recentRolls.length > 5) recentRolls.pop();
  updateRecentRolls();

  // Display result
  await new Promise(r => setTimeout(r, 120));

  resultText.style.color = result.textColor;
  resultText.style.fontFamily = result.font;
  resultText.style.textShadow = `0 0 30px ${result.glow}`;
  resultText.style.cssText += getAnimStyle(result);
  resultText.textContent = result.name;

  resultBg.style.background = result.bg;
  resultBg.style.boxShadow = `inset 0 0 60px ${result.glow}40, 0 0 40px ${result.glow}30`;
  resultBg.style.borderColor = result.glow.replace(')', ',0.3)').replace('rgba(', 'rgba(');

  resultSub.textContent = formatChance(result.chance);
  resultSub.style.color = result.color;

  // Update roll count
  document.getElementById('roll-count').textContent = `${totalRolls.toLocaleString()} ROLLS`;

  // Flash effect for rare+
  if (result.chance >= 1000) {
    triggerFlash(result);
  }

  // Lucky text for very rare
  if (result.chance >= 10000) {
    showLuckyText(result);
  }

  btn.disabled = false;
  btn.classList.remove('rolling');
  rolling = false;
}

function triggerFlash(rarity) {
  const flash = document.getElementById('flash');
  flash.style.background = rarity.glow.replace(/,[^,]+\)$/, ',0.15)');
  flash.style.transition = 'opacity 0.05s';
  flash.style.opacity = '1';
  setTimeout(() => {
    flash.style.transition = 'opacity 0.6s';
    flash.style.opacity = '0';
  }, 50);
}

function showLuckyText(rarity) {
  const el = document.getElementById('lucky-text');
  const msgs = ['LUCKY!', 'INCREDIBLE!', 'RARE FIND!', 'AMAZING!', 'PHENOMENAL!'];
  const msg = rarity.chance >= 100000 ? '✦ LEGENDARY ✦' : rarity.chance >= 10000 ? '✦ INCREDIBLE ✦' : '✦ LUCKY ✦';
  el.textContent = msg;
  el.style.color = rarity.textColor;
  el.classList.remove('lucky-show');
  void el.offsetWidth;
  el.classList.add('lucky-show');
}

function updateRecentRolls() {
  const container = document.getElementById('recent');
  container.innerHTML = '';
  recentRolls.forEach(r => {
    const chip = document.createElement('div');
    chip.className = 'recent-chip';
    chip.textContent = r.name;
    chip.style.cssText = `
      background: ${r.bg};
      color: ${r.textColor};
      border-color: ${r.glow.replace(/,[^,]+\)$/, ',0.3)')};
      font-family: ${r.font};
    `;
    container.appendChild(chip);
  });
}

// INVENTORY
function openInventory() {
  const panel = document.getElementById('inv-panel');
  panel.classList.add('open');
  renderInventory();
}

function closeInventory() {
  document.getElementById('inv-panel').classList.remove('open');
}

function renderInventory() {
  const grid = document.getElementById('inv-grid');
  const stats = document.getElementById('inv-stats');
  grid.innerHTML = '';

  const owned = RARITIES.filter(r => inventory[r.id] > 0)
    .sort((a, b) => b.chance - a.chance);

  const uniqueCount = owned.length;
  stats.textContent = `${uniqueCount} / 100 DISCOVERED  •  ${totalRolls.toLocaleString()} TOTAL ROLLS`;

  if (owned.length === 0) {
    grid.innerHTML = '<div id="inv-empty">NO RARITIES YET<br><br>START ROLLING</div>';
    return;
  }

  owned.forEach(r => {
    const card = document.createElement('div');
    card.className = `inv-card ${getCardEffectClass(r)}`;
    card.style.cssText = `background:${r.bg}; border-color:${r.glow.replace(/,[^,]+\)$/, ',0.25)')};`;

    const name = document.createElement('div');
    name.className = 'card-name';
    name.textContent = r.name;
    name.style.cssText = `color:${r.textColor};font-family:${r.font};text-shadow:0 0 10px ${r.glow};`;
    if (r.animation !== 'none') {
      name.style.animation = `${r.animation} ${animDuration(r.animation)} ease-in-out infinite`;
    }

    const count = document.createElement('div');
    count.className = 'card-count';
    count.textContent = `×${inventory[r.id]}`;

    const chance = document.createElement('div');
    chance.className = 'card-chance';
    chance.textContent = formatChance(r.chance);

    card.appendChild(name);
    card.appendChild(count);
    card.appendChild(chance);
    card.addEventListener('click', () => openDetail(r));
    grid.appendChild(card);
  });
}

// DETAIL MODAL
function openDetail(rarity) {
  const modal = document.getElementById('detail-modal');
  const card = document.getElementById('detail-card');
  const name = document.getElementById('detail-name');
  const chance = document.getElementById('detail-chance');
  const count = document.getElementById('detail-count');

  card.className = `inv-card ${getCardEffectClass(rarity)}`;
  card.style.cssText = `
    background:${rarity.bg};
    border: 2px solid ${rarity.glow.replace(/,[^,]+\)$/, ',0.4)')};
    box-shadow: 0 0 60px ${rarity.glow.replace(/,[^,]+\)$/, ',0.3)')};
    width: min(320px, 88vw);
  `;

  name.textContent = rarity.name;
  name.style.cssText = `color:${rarity.textColor};font-family:${rarity.font};text-shadow:0 0 20px ${rarity.glow};`;
  if (rarity.animation !== 'none') {
    name.style.animation = `${rarity.animation} ${animDuration(rarity.animation)} ease-in-out infinite`;
  }

  chance.textContent = formatChance(rarity.chance);
  chance.style.color = rarity.color;
  count.textContent = `Obtained ${inventory[rarity.id] || 0}×`;

  modal.classList.add('open');
}

function closeDetail() {
  document.getElementById('detail-modal').classList.remove('open');
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
  loadSave();
  createStars();

  document.getElementById('roll-count').textContent = `${totalRolls.toLocaleString()} ROLLS`;

  document.getElementById('roll-btn').addEventListener('click', doRoll);
  document.getElementById('inv-btn').addEventListener('click', openInventory);
  document.getElementById('inv-close').addEventListener('click', closeInventory);
  document.getElementById('detail-close').addEventListener('click', closeDetail);
  document.getElementById('detail-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('detail-modal')) closeDetail();
  });

  // Show last result if exists
  const resultText = document.getElementById('result-text');
  resultText.textContent = '???';
  resultText.style.color = '#333355';
  resultText.style.fontFamily = "'Rajdhani', sans-serif";
  document.getElementById('result-sub').textContent = 'PRESS ROLL';
});
