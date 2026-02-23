# 🧩 Micro-Frontends Demo — Webpack Module Federation

A demonstration of **micro-frontend architecture** using **Webpack 5 Module Federation**. Three independently built and deployed React applications compose into a single unified storefront at runtime.

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                Shell Host (:3000)                    │
│                                                     │
│  ┌───────────────────────────────────────────────┐  │
│  │    Header Component (Team A Remote :3001)      │  │
│  │    ← loaded via remoteEntry.js at runtime      │  │
│  └───────────────────────────────────────────────┘  │
│                                                     │
│  ┌───────────────────────────────────────────────┐  │
│  │  Product List Component (Team B Remote :3002)  │  │
│  │    ← loaded via remoteEntry.js at runtime      │  │
│  └───────────────────────────────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

| Application | Role | Port | Exposes |
|-------------|------|------|---------|
| **Shell** | Host — composes remotes | `3000` | — |
| **Team A Header** | Remote — navigation bar | `3001` | `./Header` |
| **Team B Products** | Remote — product grid | `3002` | `./ProductList` |

---

## Quick Start

```bash
# 1. Install all dependencies (uses npm workspaces)
npm install

# 2. Start all three dev servers simultaneously
npm start
```

Then open **http://localhost:3000** in your browser.

You can also run each app independently:

```bash
npm run start:team-a   # Header standalone  → http://localhost:3001
npm run start:team-b   # Products standalone → http://localhost:3002
npm run start:shell    # Shell host          → http://localhost:3000
```

---

## How It Works

### Module Federation

Webpack 5's **ModuleFederationPlugin** allows each application to:

1. **Expose** components as remote modules (`remoteEntry.js`)
2. **Consume** remote modules from other applications at runtime
3. **Share** dependencies (`react`, `react-dom`) as singletons to avoid duplication

### Async Bootstrap Pattern

Each app uses a two-file entry pattern:

```
index.js  →  import("./bootstrap")   // async boundary
bootstrap.js  →  createRoot(...)      // actual React init
```

This lets Webpack negotiate shared module versions **before** React initializes.

### Error Handling

The Shell uses `React.Suspense` + `ErrorBoundary` so that:
- **Loading state**: Animated skeleton appears while remote chunks download
- **Failure state**: Friendly error card with retry button if a remote is unavailable

---

## Project Structure

```
micro-frontend/
├── package.json             # Workspace root
├── README.md
├── shell/                   # Host application
│   ├── src/
│   │   ├── App.jsx          # Composes Header + ProductList
│   │   ├── App.css          # Global dark theme
│   │   ├── bootstrap.js
│   │   └── index.js
│   ├── public/index.html
│   ├── webpack.config.js    # Consumes remotes
│   └── package.json
├── team-a-header/           # Team A remote
│   ├── src/
│   │   ├── Header.jsx       # Responsive nav bar
│   │   ├── Header.css
│   │   ├── bootstrap.js
│   │   └── index.js
│   ├── public/index.html
│   ├── webpack.config.js    # Exposes ./Header
│   └── package.json
└── team-b-products/         # Team B remote
    ├── src/
    │   ├── ProductList.jsx   # Product card grid
    │   ├── ProductList.css
    │   ├── bootstrap.js
    │   └── index.js
    ├── public/index.html
    ├── webpack.config.js     # Exposes ./ProductList
    └── package.json
```

---

## Key Concepts Demonstrated

| Concept | Implementation |
|---------|----------------|
| **Independent deployment** | Each app has its own `package.json`, build config, and dev server |
| **Runtime integration** | Remote modules loaded via `remoteEntry.js` — no build-time coupling |
| **Shared dependencies** | `react` & `react-dom` configured as singletons across all apps |
| **Graceful degradation** | ErrorBoundary + Suspense handle remote failures |
| **Team autonomy** | Teams A & B own their components end-to-end |

---

## Tech Stack

- **React 18** — UI framework
- **Webpack 5** — Bundler with Module Federation
- **Babel** — JSX/ES6+ transpilation
- **Concurrently** — Run all dev servers in parallel
