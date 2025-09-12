# Fold Selection Only

Folds all foldable regions fully contained by the current selection. Works with any language that provides folding ranges.

## Use
1. Select a region.
2. Run **Fold: Everything Inside Selection** (`foldSelectionOnly.run`) or press **Ctrl+K, Ctrl+,** 

## Build / Test
```bash
npm i
npm run compile
```

## Package a .vsix
```bash
npm i -g @vscode/vsce
vsce package
```
