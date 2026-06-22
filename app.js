// ============================================
// CORNE KEYBOARD TRAINER — App Logic
// Parsed from dieselsaurav/zmk-for-keyboards
// ============================================

// --- Layer Data (from corne.keymap) ---
const LAYERS = [
  {
    name: 'BASE', hint: 'Default',
    rows: [
      ['Tab','Q','W','E','R','T',  'Y','U','I','O','P','Bksp'],
      ['Ctrl/Esc','GUI/A','Alt/S','Ctrl/D','Shft/F','G',  'H','Shft/J','Ctrl/K','Alt/L','GUI/\'','Hyper'],
      ['LShift','Z','X','C','V','B',  'N','M',',','.','/','Esc']
    ],
    thumbs: [['Media/Esc','Nav/Spc','Mouse/Tab'],['Sym/Ent','Num/Bksp','Fun/Del']],
    mods: {
      13:'LGUI', 14:'LALT', 15:'LCTRL', 16:'LSHFT',
      19:'RSHFT', 20:'RCTRL', 21:'RALT', 22:'RGUI'
    },
    layerHolds: {36:'MEDIA',37:'NAV',38:'MOUSE',39:'SYM',40:'NUM',41:'FUN'}
  },
  {
    name: 'NAV', hint: 'Hold Space',
    rows: [
      ['','','','','','',  'Redo','Paste','Copy','Cut','Undo',''],
      ['','GUI','Alt','Ctrl','Shift','',  '←','↓','↑','→','Caps',''],
      ['','','','','','',  'Ins','Home','PgDn','PgUp','End','']
    ],
    thumbs: [['','',''],['Enter','Bksp','Del']],
    mods: {13:'LGUI',14:'LALT',15:'LCTRL',16:'LSHFT'}, layerHolds: {}
  },
  {
    name: 'NUM', hint: 'Hold Bksp',
    rows: [
      ['','[','7','8','9',']',  '','','','','',''],
      ['',';','4','5','6','=',  '','Shift','Ctrl','Alt','GUI',''],
      ['','`','1','2','3','\\',  '','','','','','']
    ],
    thumbs: [['.','0','-'],['','','']],
    mods: {19:'RSHFT',20:'RCTRL',21:'RALT',22:'RGUI'}, layerHolds: {}
  },
  {
    name: 'MEDIA', hint: 'Hold Esc',
    rows: [
      ['','','','','','',  'RGB','Effect','Hue+','Sat+','',''],
      ['','GUI','Alt','Ctrl','Shift','',  'ExtPwr','Prev','Vol-','Vol+','Next',''],
      ['','','','','','',  'OutTog','BT 0','BT 1','BT 2','BT 3','BT Clr']
    ],
    thumbs: [['','',''],['Stop','Play','Mute']],
    mods: {13:'LGUI',14:'LALT',15:'LCTRL',16:'LSHFT'}, layerHolds: {}
  },
  {
    name: 'SYM', hint: 'Hold Enter',
    rows: [
      ['','{','&','*','(','}',  '','','','','',''],
      ['',':','$','%','^','+',  '','Shift','Ctrl','Alt','GUI',''],
      ['','~','!','@','#','|',  '','','','','','']
    ],
    thumbs: [['(',')', '_'],['','','']],
    mods: {19:'RSHFT',20:'RCTRL',21:'RALT',22:'RGUI'}, layerHolds: {}
  },
  {
    name: 'FUN', hint: 'Hold Del',
    rows: [
      ['','F12','F7','F8','F9','PrtSc',  '','','','','',''],
      ['','F11','F4','F5','F6','ScrLk',  '','Shift','Ctrl','Alt','GUI',''],
      ['','F10','F1','F2','F3','Pause',  '','','','','','']
    ],
    thumbs: [['Menu','Space','Tab'],['','','']],
    mods: {19:'RSHFT',20:'RCTRL',21:'RALT',22:'RGUI'}, layerHolds: {}
  },
  {
    name: 'MOUSE', hint: 'Hold Tab',
    rows: [
      ['','','','','','',  '','','','','',''],
      ['','GUI','Alt','Ctrl','Shift','',  'M←','M↓','M↑','M→','',''],
      ['','','','','','',  'S←','S↓','S↑','S→','','']
    ],
    thumbs: [['','',''],['MidClk','LClick','RClick']],
    mods: {13:'LGUI',14:'LALT',15:'LCTRL',16:'LSHFT'}, layerHolds: {}
  }
];

const COMBOS = [
  {keys:['F','J'], result:'Caps Word', positions:[16,19]},
  {keys:['W','E'], result:'Esc', positions:[2,3]},
  {keys:['I','O'], result:'Bksp', positions:[8,9]},
  {keys:['O','P'], result:'Del', positions:[9,10]},
  {keys:['S','D'], result:'Tab', positions:[14,15]},
  {keys:['K','L'], result:'Enter', positions:[20,21]},
  {keys:['X','C'], result:'Copy', positions:[26,27]},
  {keys:['C','V'], result:'Paste', positions:[27,28]},
  {keys:['X','V'], result:'Cut', positions:[26,28]},
  {keys:['J','M'], result:'- Minus', positions:[19,31]},
  {keys:['H','N'], result:'_ Under', positions:[18,30]},
  {keys:['F','V'], result:'= Equal', positions:[16,28]},
  {keys:['S','X'], result:'` Grave', positions:[14,26]},
  {keys:['L','\''], result:'; Semi', positions:[21,22]}
];

// Map physical keyboard keys to Corne positions (base layer)
const KEY_TO_POS = {
  'Tab':0,'q':1,'w':2,'e':3,'r':4,'t':5,'y':6,'u':7,'i':8,'o':9,'p':10,'Backspace':11,
  'CapsLock':12,'a':13,'s':14,'d':15,'f':16,'g':17,'h':18,'j':19,'k':20,'l':21,"'":22,'Enter':23,
  'ShiftLeft':24,'z':25,'x':26,'c':27,'v':28,'b':29,'n':30,'m':31,',':32,'.':33,'/':34,'Escape':35
};

// --- State ---
let currentLayer = 0;
let currentMode = 'explore';
let practiceText = '';
let practicePos = 0;
let correctCount = 0;
let totalCount = 0;
let streak = 0;
let bestStreak = 0;
let practiceStart = null;
let quizTarget = -1;
let keyElements = {};

// --- Render Functions ---
function posToIndex(row, col) { return row * 12 + col; }

function renderKeyboard() {
  const layer = LAYERS[currentLayer];
  const leftEl = document.getElementById('kb-left');
  const rightEl = document.getElementById('kb-right');
  leftEl.innerHTML = '';
  rightEl.innerHTML = '';
  keyElements = {};

  // Main rows (3 rows, 6 keys each side)
  for (let r = 0; r < 3; r++) {
    const leftRow = document.createElement('div');
    leftRow.className = 'key-row';
    const rightRow = document.createElement('div');
    rightRow.className = 'key-row';

    for (let c = 0; c < 6; c++) {
      leftRow.appendChild(createKey(layer.rows[r][c], posToIndex(r, c), layer));
    }
    for (let c = 6; c < 12; c++) {
      rightRow.appendChild(createKey(layer.rows[r][c], posToIndex(r, c), layer));
    }
    leftEl.appendChild(leftRow);
    rightEl.appendChild(rightRow);
  }

  // Thumb clusters
  const leftThumb = document.createElement('div');
  leftThumb.className = 'thumb-cluster';
  const rightThumb = document.createElement('div');
  rightThumb.className = 'thumb-cluster';

  layer.thumbs[0].forEach((lbl, i) => {
    leftThumb.appendChild(createKey(lbl, 36 + i, layer, true));
  });
  layer.thumbs[1].forEach((lbl, i) => {
    rightThumb.appendChild(createKey(lbl, 39 + i, layer, true));
  });
  leftEl.appendChild(leftThumb);
  rightEl.appendChild(rightThumb);

  document.getElementById('keyboard-layer-name').textContent = layer.name + ' LAYER';
}

function createKey(label, pos, layer, isThumb = false) {
  const key = document.createElement('div');
  key.className = 'key' + (isThumb ? ' thumb' : '');
  key.dataset.pos = pos;

  if (!label || label === '') {
    key.classList.add('empty');
    label = '';
  }

  if (layer.mods && layer.mods[pos]) {
    key.classList.add('homerow-mod');
  }
  if (layer.layerHolds && layer.layerHolds[pos]) {
    key.classList.add('layer-hold');
  }
  if (pos === quizTarget && currentMode === 'quiz') {
    key.classList.add('target');
  }

  // Display label
  const mainLabel = document.createElement('span');
  mainLabel.className = 'key-label';
  const subLabel = document.createElement('span');
  subLabel.className = 'key-sub';

  if (label.includes('/')) {
    const parts = label.split('/');
    mainLabel.textContent = parts[1];
    subLabel.textContent = parts[0];
  } else {
    mainLabel.textContent = label;
    if (layer.mods && layer.mods[pos]) subLabel.textContent = layer.mods[pos];
    else if (layer.layerHolds && layer.layerHolds[pos]) subLabel.textContent = layer.layerHolds[pos];
  }

  key.appendChild(mainLabel);
  key.appendChild(subLabel);

  // Events
  key.addEventListener('mouseenter', () => showKeyInfo(label, pos, layer));
  key.addEventListener('click', () => {
    if (currentMode === 'quiz') handleQuizClick(pos);
    else {
      key.classList.add('pressed');
      setTimeout(() => key.classList.remove('pressed'), 200);
    }
  });

  keyElements[pos] = key;
  return key;
}

function showKeyInfo(label, pos, layer) {
  const main = document.getElementById('key-info-main');
  const details = document.getElementById('key-info-details');
  if (!label) { main.textContent = '—'; details.innerHTML = '<p style="color:var(--text-muted)">Empty on this layer</p>'; return; }

  main.textContent = label.includes('/') ? label.split('/')[1] : label;
  let html = '';
  const row = Math.floor(pos / 12);
  const col = pos % 12;
  const side = col < 6 ? 'Left' : 'Right';
  html += `<p class="detail-label">Position ${pos} · Row ${row} · ${side} half</p>`;

  if (label.includes('/')) {
    const [mod, tap] = label.split('/');
    html += `<p>Tap: <strong>${tap}</strong> · Hold: <strong>${mod}</strong></p>`;
  }
  if (layer.mods && layer.mods[pos]) html += `<p>Homerow mod: <strong>${layer.mods[pos]}</strong></p>`;
  if (layer.layerHolds && layer.layerHolds[pos]) html += `<p>Hold for layer: <strong>${layer.layerHolds[pos]}</strong></p>`;

  const relatedCombos = COMBOS.filter(c => c.positions.includes(pos));
  if (relatedCombos.length > 0) {
    html += '<p>Combos: ' + relatedCombos.map(c => `<strong>${c.keys.join('+')} → ${c.result}</strong>`).join(', ') + '</p>';
  }
  details.innerHTML = html;
}

function renderLayerTabs() {
  const container = document.getElementById('layer-tabs');
  container.innerHTML = '';
  LAYERS.forEach((layer, i) => {
    const tab = document.createElement('button');
    tab.className = 'layer-tab' + (i === currentLayer ? ' active' : '');
    tab.innerHTML = `${layer.name}<span class="tab-hint">${layer.hint}</span>`;
    tab.addEventListener('click', () => switchLayer(i));
    container.appendChild(tab);
  });
}

function switchLayer(idx) {
  currentLayer = idx;
  renderLayerTabs();
  renderKeyboard();
  // Update practice area layer badge
  const badge = document.getElementById('practice-layer-badge');
  if (badge) badge.textContent = LAYERS[currentLayer].name + ' Layer';
  // If in practice mode, generate a new layer-appropriate prompt
  if (currentMode === 'practice') {
    newPrompt();
    showToast(`Layer: ${LAYERS[idx].name} — new prompt loaded`);
  } else {
    showToast(`Layer: ${LAYERS[idx].name}`);
  }
}

function renderCombos() {
  const grid = document.getElementById('combos-grid');
  grid.innerHTML = '';
  COMBOS.forEach(combo => {
    const item = document.createElement('div');
    item.className = 'combo-item';
    item.innerHTML = `
      <div class="combo-keys">
        <span class="combo-key-tag">${combo.keys[0]}</span>
        <span class="combo-plus">+</span>
        <span class="combo-key-tag">${combo.keys[1]}</span>
      </div>
      <span class="combo-result">${combo.result}</span>
    `;
    item.addEventListener('mouseenter', () => {
      combo.positions.forEach(p => { if (keyElements[p]) keyElements[p].classList.add('target'); });
    });
    item.addEventListener('mouseleave', () => {
      combo.positions.forEach(p => { if (keyElements[p]) keyElements[p].classList.remove('target'); });
    });
    grid.appendChild(item);
  });
}

// --- Mode Switching ---
function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-card').forEach(c => c.classList.toggle('active', c.dataset.mode === mode));
  document.getElementById('practice-area').style.display = mode === 'practice' ? '' : 'none';
  document.getElementById('quiz-area').style.display = mode === 'quiz' ? '' : 'none';
  document.getElementById('info-panel').style.display = mode === 'explore' ? '' : 'none';
  if (mode === 'practice') newPrompt();
  if (mode === 'quiz') nextQuizQuestion();
  renderKeyboard();
}

document.querySelectorAll('.mode-card').forEach(card => {
  card.addEventListener('click', () => setMode(card.dataset.mode));
});

// --- Practice Mode ---
// Layer-specific prompts so practice matches the active layer
const LAYER_PROMPTS = {
  BASE: [
    'the quick brown fox jumps over the lazy dog',
    'pack my box with five dozen liquor jugs',
    'how vexingly quick daft zebras jump',
    'sphinx of black quartz judge my vow',
    'two driven jocks help fax my big quiz',
    'the five boxing wizards jump quickly',
    'jackdaws love my big sphinx of quartz',
    'func main() { fmt.Println("hello") }',
    'const data = await fetch(url);',
    'git commit -m "fix: resolve split issue"',
    'sudo systemctl restart nginx',
    'docker compose up -d --build',
    'npm run dev -- --port 3000',
    'export PATH="$HOME/.local/bin:$PATH"',
  ],
  NAV: [
    'left down up right home end',
    'page down page up insert caps',
    'undo cut copy paste redo',
    'home end insert delete backspace',
    'left left up up down down right',
    'copy paste undo redo cut',
    'up down left right left right',
    'home page down page up end insert',
  ],
  NUM: [
    '1234567890',
    '192.168.1.1',
    '42 17 99 256 1024 8080',
    '3.14159265',
    '0 1 1 2 3 5 8 13 21 34',
    '127.0.0.1:3000',
    '2024-06-21',
    '9876543210',
    '100 200 300 400 500',
    '255.255.255.0',
  ],
  MEDIA: [
    'play pause next prev stop mute',
    'volume up volume down mute',
    'bluetooth 0 1 2 3 clear',
    'rgb toggle effect hue saturation',
    'prev next play stop mute',
    'ext power output toggle',
  ],
  SYM: [
    '{braces} [brackets] (parens)',
    '$100 + 50% = ~$150',
    'user@host.com',
    '#tag !important @mention',
    'a | b & c ^ d ~ e',
    '() => { return true; }',
    'key: value + extra | pipe',
    '{} [] () $ % ^ & * ~ ! @ #',
    '$var + $other = $result',
    'if (x & y) | (a ^ b) { }',
  ],
  FUN: [
    'F1 F2 F3 F4 F5 F6',
    'F7 F8 F9 F10 F11 F12',
    'F1 help F5 refresh F11 fullscreen',
    'print screen scroll lock pause',
    'F12 devtools F5 reload F3 search',
    'F4 close F2 rename F1 help',
  ],
  MOUSE: [
    'move left move right move up move down',
    'scroll up scroll down left click right click',
    'left click middle click right click',
    'scroll left scroll right move up move down',
    'click drag scroll move click',
  ],
};

function getPromptsForLayer() {
  const layerName = LAYERS[currentLayer].name;
  return LAYER_PROMPTS[layerName] || LAYER_PROMPTS.BASE;
}

function newPrompt() {
  const prompts = getPromptsForLayer();
  practiceText = prompts[Math.floor(Math.random() * prompts.length)];
  practicePos = 0; correctCount = 0; totalCount = 0; practiceStart = null;
  // Update the layer badge
  const badge = document.getElementById('practice-layer-badge');
  if (badge) badge.textContent = LAYERS[currentLayer].name + ' Layer';
  renderPrompt();
  updateStats();
}

function resetPractice() {
  practicePos = 0; correctCount = 0; totalCount = 0; streak = 0; practiceStart = null;
  renderPrompt();
  updateStats();
}

function renderPrompt() {
  const el = document.getElementById('practice-prompt');
  el.innerHTML = '';
  for (let i = 0; i < practiceText.length; i++) {
    const span = document.createElement('span');
    span.className = 'practice-char';
    span.textContent = practiceText[i] === ' ' ? '·' : practiceText[i];
    if (i < practicePos) span.classList.add(span.dataset.wrong ? 'incorrect' : 'correct');
    else if (i === practicePos) span.classList.add('current');
    else span.classList.add('pending');
    span.dataset.index = i;
    el.appendChild(span);
  }
}

function handlePracticeKey(e) {
  if (currentMode !== 'practice' || !practiceText) return;
  if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') return;
  if (practicePos >= practiceText.length) return;
  e.preventDefault();

  if (!practiceStart) practiceStart = Date.now();
  totalCount++;

  const expected = practiceText[practicePos];
  const chars = document.querySelectorAll('.practice-char');

  if (e.key === expected) {
    correctCount++;
    streak++;
    if (streak > bestStreak) bestStreak = streak;
    chars[practicePos].classList.remove('current');
    chars[practicePos].classList.add('correct');
    highlightKeyByChar(expected, 'correct');
  } else {
    streak = 0;
    chars[practicePos].classList.remove('current');
    chars[practicePos].classList.add('incorrect');
    chars[practicePos].dataset.wrong = '1';
    highlightKeyByChar(expected, 'incorrect');
  }

  practicePos++;
  if (practicePos < practiceText.length) {
    chars[practicePos].classList.add('current');
  } else {
    showToast('✨ Complete! ' + calcWPM() + ' WPM · ' + calcAccuracy() + '% accuracy');
  }
  updateStats();
}

function highlightKeyByChar(char, cls) {
  const layer = LAYERS[currentLayer];
  let pos = -1;
  // Search main rows
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 12; c++) {
      const lbl = layer.rows[r][c];
      if (!lbl) continue;
      const clean = lbl.includes('/') ? lbl.split('/')[1] : lbl;
      if (clean.toLowerCase() === char.toLowerCase() || clean === char) {
        pos = posToIndex(r, c);
        break;
      }
    }
    if (pos >= 0) break;
  }
  // Search thumb keys
  if (pos === -1) {
    layer.thumbs.flat().forEach((lbl, i) => {
      if (!lbl) return;
      const clean = lbl.includes('/') ? lbl.split('/')[1] : lbl;
      if (clean.toLowerCase() === char.toLowerCase() || clean === char) {
        pos = 36 + i;
      }
    });
  }
  // Fallback: space → Nav/Space thumb on base
  if (pos === -1 && char === ' ') pos = 37;
  if (pos >= 0 && keyElements[pos]) {
    keyElements[pos].classList.add(cls);
    setTimeout(() => keyElements[pos].classList.remove(cls), 400);
  }
}

function calcWPM() {
  if (!practiceStart || practicePos < 2) return 0;
  const mins = (Date.now() - practiceStart) / 60000;
  return Math.round((practicePos / 5) / mins);
}

function calcAccuracy() {
  return totalCount === 0 ? 100 : Math.round((correctCount / totalCount) * 100);
}

function updateStats() {
  document.getElementById('stat-wpm').textContent = calcWPM();
  document.getElementById('stat-accuracy').textContent = calcAccuracy();
  document.getElementById('stat-streak').textContent = streak;
}

// --- Quiz Mode ---
function nextQuizQuestion() {
  const layer = LAYERS[currentLayer];
  const validPositions = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 12; c++) {
      if (layer.rows[r][c]) validPositions.push(posToIndex(r, c));
    }
  }
  layer.thumbs.flat().forEach((lbl, i) => {
    if (lbl) validPositions.push(36 + (i < 3 ? i : i));
  });

  if (validPositions.length === 0) { showToast('No keys on this layer to quiz!'); return; }
  quizTarget = validPositions[Math.floor(Math.random() * validPositions.length)];
  renderKeyboard();

  // Find the label for the target
  let targetLabel = '';
  const r = Math.floor(quizTarget / 12);
  const c = quizTarget % 12;
  if (quizTarget >= 36) {
    const ti = quizTarget - 36;
    targetLabel = ti < 3 ? layer.thumbs[0][ti] : layer.thumbs[1][ti - 3];
  } else if (r < 3 && c < 12) {
    targetLabel = layer.rows[r][c];
  }
  document.getElementById('quiz-prompt').innerHTML =
    `Find and click: <strong style="color:var(--accent-warm);font-size:22px;">${targetLabel || '?'}</strong>`;
}

function handleQuizClick(pos) {
  if (pos === quizTarget) {
    streak++;
    if (streak > bestStreak) bestStreak = streak;
    showToast('✅ Correct! Streak: ' + streak);
    if (keyElements[pos]) {
      keyElements[pos].classList.add('correct');
      setTimeout(() => { keyElements[pos].classList.remove('correct'); nextQuizQuestion(); }, 500);
    } else {
      nextQuizQuestion();
    }
  } else {
    streak = 0;
    showToast('❌ Wrong! Try again');
    if (keyElements[pos]) {
      keyElements[pos].classList.add('incorrect');
      setTimeout(() => keyElements[pos].classList.remove('incorrect'), 400);
    }
  }
  updateStats();
}

// --- Physical Keyboard Handling ---
document.addEventListener('keydown', (e) => {
  if (currentMode === 'practice') {
    handlePracticeKey(e);
    return;
  }

  // In explore mode, highlight the pressed key
  const keyLower = e.key.toLowerCase();
  const layer = LAYERS[0]; // Always map to base layer for physical key detection
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 12; c++) {
      const lbl = layer.rows[r][c];
      const clean = (lbl.includes('/') ? lbl.split('/')[1] : lbl).toLowerCase();
      if (clean === keyLower || clean === e.key) {
        const pos = posToIndex(r, c);
        if (keyElements[pos]) {
          keyElements[pos].classList.add('pressed');
          showKeyInfo(LAYERS[currentLayer].rows[r]?.[c] || lbl, pos, LAYERS[currentLayer]);
        }
      }
    }
  }
  // Space → thumb
  if (e.key === ' ') {
    e.preventDefault();
    if (keyElements[37]) keyElements[37].classList.add('pressed');
  }
});

document.addEventListener('keyup', () => {
  Object.values(keyElements).forEach(el => el.classList.remove('pressed'));
});

// Number keys 0-6 switch layers (works in explore and quiz modes)
document.addEventListener('keydown', (e) => {
  if (currentMode !== 'practice') {
    const num = parseInt(e.key);
    if (!isNaN(num) && num >= 0 && num <= 6) {
      switchLayer(num);
    }
  }
});

// --- Toast ---
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('visible'), 2500);
}

// --- Init ---
renderLayerTabs();
renderKeyboard();
renderCombos();
showToast('Press 0-6 to switch layers · Hover keys for details');
