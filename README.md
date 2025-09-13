# Fold / Unfold Selection Only

[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/Sammy.fold-selection-only.svg?style=flat-square)](https://marketplace.visualstudio.com/items?itemName=Sammy.fold-selection-only)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/Sammy.fold-selection-only.svg?style=flat-square)](https://marketplace.visualstudio.com/items?itemName=Sammy.fold-selection-only)

A VS Code extension that adds **Fold / Unfold commands which only act inside the current selection**.  
Perfect when you want to collapse or expand code *just in the region you care about*, without affecting the rest of the file.

![Icon](media/icon.png)

---

## ✨ Features

- **Fold Everything Inside Selection**  
  Collapse all foldable regions that are fully contained in your current selection.

- **Unfold Everything Inside Selection**  
  Expand all foldable regions fully contained in your current selection.

- **Toggle Fold/Unfold Inside Selection**  
  If anything inside the selection was previously folded, it unfolds; otherwise it folds.  

- Works in any language that provides folding ranges (JavaScript, TypeScript, JSON, XML, Python, etc.).

- Integrates with [Right Click Code Folding](https://marketplace.visualstudio.com/items?itemName=ooiks.rightclickcodefolding):  
  - If installed, your commands appear in its **Fold / Unfold** submenu.  
  - If not, the extension automatically provides its own submenu.

---

## ⌨️ Commands & Keybindings

| Command                                | Default Keybinding         |
|----------------------------------------|----------------------------|
| `Fold Everything Inside Selection`     | <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>,</kbd> |
| `Unfold Everything Inside Selection`   | <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>.</kbd> |
| `Toggle Fold/Unfold Inside Selection`  | <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>;</kbd> |

> Keybindings only work when the editor has focus **and** you have an active selection.

---

## 📂 Context Menu

- Right-click inside the editor → **Fold / Unfold** submenu.
- Your three commands appear alongside the standard folding actions.  
- If *Right Click Code Folding* extension is installed, your commands merge into its submenu.  
- If not, this extension provides its own submenu.

---

## 🚀 Installation

1. Install from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=Sammy.fold-selection-only)  
   or search **Fold/Unfold Selection Only** in VS Code’s Extensions view.  
2. Reload VS Code.

---

## ⚙️ Configuration

No configuration required.  
Optional: customize or rebind the keybindings in your **Keyboard Shortcuts** (`Ctrl+K Ctrl+S`).

---

## 🛠 Development

Clone and build locally:

```bash
git clone https://github.com/hoffsam/fold-selection-only.git
cd fold-selection-only
npm install
npm run compile
