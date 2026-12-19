# Nova — Smart Calculator

A modern, responsive calculator built with **HTML, CSS, and vanilla JavaScript**. Nova features a dark glass-inspired interface, live result previews, keyboard support, and a recent-calculations panel.

## Features

- Addition, subtraction, multiplication, and division
- Remainder (`%`) operation
- Live result preview while entering an expression
- Operator precedence (for example, `10 + 5 * 2` gives `20`)
- Parenthesis support in the calculation engine
- Clear (`AC`) and delete (`Backspace` / `⌫`) controls
- Keyboard support
- Recent calculation history (latest five results)
- Division-by-zero and invalid-expression handling
- Responsive layout for desktop and mobile screens
- Lightweight interactions and reduced-motion support

## Project files

```text
premium-calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code or another editor.
3. Open `index.html` in your browser.
4. For a convenient development workflow, you can use the VS Code **Live Server** extension.

No build tools or JavaScript packages are required. Google Fonts are loaded from the web; fallback fonts are included if they are unavailable.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0`–`9` | Enter a number |
| `+`, `-`, `*`, `/`, `%` | Enter an operator |
| `.` | Decimal point |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Escape` | Clear the current calculation |

## Deploy with GitHub Pages

1. Create a **public** repository on GitHub (for example, `premium-calculator`).
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository's root folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder, then save.
6. After GitHub Pages finishes publishing, open the URL shown in the Pages settings. It normally follows this format:

   `https://YOUR-USERNAME.github.io/premium-calculator/`

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

## Notes

- `%` is implemented as the remainder operator. For example, `10 % 3` returns `1`.
- The calculator evaluates only the supported arithmetic syntax using a small parser; it does not use `eval()` or `Function()`.

---

Created as a beginner front-end development internship project.
