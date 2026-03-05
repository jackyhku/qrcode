# QR Code Generator

A sleek, modern QR code generator web app. Paste any URL or text and get an instant QR code — with customizable colors and sizes.

🔗 **Live Demo:** [https://jackyhku.github.io/qrcode/](https://jackyhku.github.io/qrcode/)

![QR Code Generator](https://img.shields.io/badge/QR_Code-Generator-8b5cf6?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)

## ✨ Features

- **Instant QR Generation** — Real-time QR code creation as you type or paste
- **Customizable Colors** — Pick any foreground and background color
- **Multiple Sizes** — Small, Medium, or Large output
- **Download as PNG** — One-click high-resolution download (2× crisp)
- **Copy to Clipboard** — Instantly copy the QR code image
- **Responsive Design** — Works beautifully on desktop and mobile
- **Dark Theme** — Modern glassmorphic UI with animated gradients

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/jackyhku/qrcode.git
cd qrcode

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Vite** | Build tool & dev server |
| **TypeScript** | Type-safe application logic |
| **qrcode** | QR code generation library |
| **Vanilla CSS** | Custom dark theme with glassmorphism |

## 📁 Project Structure

```
qrcode/
├── index.html          # Main HTML page
├── src/
│   ├── main.ts         # App logic (QR generation, events)
│   ├── style.css       # Design system & styles
│   └── qrcode.d.ts     # TypeScript type declarations
├── package.json
└── tsconfig.json
```

## 🌐 Deployment

This project is deployed on **GitHub Pages**. To deploy your own:

1. Build the project: `npm run build`
2. Push the `dist/` folder to the `gh-pages` branch, or configure GitHub Pages to serve from it.

For **Vercel** deployment, simply connect the repo — Vite projects are auto-detected.

## 📄 License

MIT © [jackyhku](https://github.com/jackyhku)
