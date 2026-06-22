# ⌨️ Corne Trainer

> **An interactive web-based trainer for the Corne MX split keyboard** — learn your Miryoku-style QWERTY layout, homerow mods, and all 7 layers without leaving your browser.

![Corne Trainer Banner](https://img.shields.io/badge/keyboard-Corne%20MX-blueviolet?style=for-the-badge&logo=data:image/svg+xml;base64,) 
![Vanilla JS](https://img.shields.io/badge/built%20with-Vanilla%20JS-f7df1e?style=for-the-badge&logo=javascript)
![No Build Step](https://img.shields.io/badge/no%20build-step-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

---

## ✨ Features

### 🔍 Explore Mode
- Visualize all **7 layers** side-by-side in a split keyboard layout
- **Hover any key** to see its tap action, hold action, homerow mod, and layer-hold binding in a live detail panel
- **Press number keys 0–6** to instantly switch between layers
- **Combo reference panel** with all 14 combos — hover a combo to highlight its keys on the keyboard
- Physical keystrokes are reflected live on the visual keyboard

### ⌨️ Practice Mode
- **Layer-aware prompts** — each layer generates prompts relevant to its keys (e.g., symbols for SYM, numbers for NUM, arrows for NAV)
- Live **WPM**, **accuracy %**, and **streak** statistics
- Correct/incorrect keystrokes animate the corresponding key on the visual keyboard in real time
- New Prompt and Reset controls for instant restarts

### 🎯 Quiz Mode
- A random key is highlighted on the keyboard — click the correct key to score
- Streak counter rewards consecutive correct answers
- Works on all 7 layers — great for drilling less-used layers like MEDIA or FUN

---

## 🗂️ Layers

| # | Name    | Activated By          | Description                                   |
|---|---------|----------------------|-----------------------------------------------|
| 0 | BASE    | Default              | QWERTY + homerow mods (GUI/Alt/Ctrl/Shift)   |
| 1 | NAV     | Hold Space           | Arrow keys, Undo/Cut/Copy/Paste/Redo          |
| 2 | NUM     | Hold Backspace       | Number pad style layout + brackets            |
| 3 | MEDIA   | Hold Esc             | Media playback, RGB, Bluetooth, volume        |
| 4 | SYM     | Hold Enter           | Symbols: `{}[]()$%^&*~!@#`                  |
| 5 | FUN     | Hold Delete          | F1–F12 + Print Screen, Scroll Lock, Pause    |
| 6 | MOUSE   | Hold Tab             | Mouse movement and click emulation            |

---

## 🔗 Combos (14 total)

| Keys       | Output      |
|------------|-------------|
| `W` + `E`  | Esc         |
| `S` + `D`  | Tab         |
| `F` + `J`  | Caps Word   |
| `X` + `C`  | Copy        |
| `C` + `V`  | Paste       |
| `X` + `V`  | Cut         |
| `I` + `O`  | Backspace   |
| `O` + `P`  | Delete      |
| `K` + `L`  | Enter       |
| `J` + `M`  | `-` Minus   |
| `H` + `N`  | `_` Under   |
| `F` + `V`  | `=` Equal   |
| `S` + `X`  | `` ` `` Grave |
| `L` + `'`  | `;` Semi    |

---

## 🚀 Getting Started

No build step, no dependencies, no package manager required.

### Run Locally

```bash
git clone https://github.com/wahidzzz/corne-learner.git
cd corne-learner
```

Then open `index.html` directly in your browser, **or** use any static file server:

```bash
# Python 3
python3 -m http.server 8080

# Node.js (npx)
npx serve .

# VS Code
# Use the "Live Server" extension
```

Visit `http://localhost:8080` in your browser.

---

## 🎮 Keyboard Shortcuts

| Key          | Action                        |
|--------------|-------------------------------|
| `0` – `6`    | Switch to layer 0–6           |
| Any letter   | Highlights the key on BASE layer (Explore mode) |
| `Space`      | Highlights the Nav/Space thumb key |

---

## 📁 Project Structure

```
corne-learner/
├── index.html   # App shell — HTML structure and layout
├── style.css    # Dark-mode industrial aesthetic, all styles
└── app.js       # All layer data, combos, and app logic (vanilla JS)
```

The entire app is **~41 KB** of plain HTML, CSS, and JavaScript — no frameworks, no bundlers, no runtime dependencies.

---

## 🖥️ Stack

- **HTML5** — semantic structure
- **CSS3** — dark-mode design, CSS variables, grid layout
- **Vanilla JavaScript (ES6+)** — all state management, rendering, and event handling

---

## 🪄 Layout Source

Layer definitions are parsed from a **ZMK keymap** (`corne.keymap`) targeting a standard 42-key Corne MX with a Miryoku-inspired layout. The layout features:

- **Homerow mods** (GACS / SCAG) for modifier access without dedicated keys
- **6 thumb-activated layers** for numbers, navigation, symbols, media, function keys, and mouse emulation
- **One-hand modifier access** via layer-hold thumb keys

---

## 🤝 Contributing

Pull requests are welcome! To add a new feature or fix a bug:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push and open a Pull Request

---

## 📄 License

MIT © [wahidzzz](https://github.com/wahidzzz)
