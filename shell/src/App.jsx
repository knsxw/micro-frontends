import React, { Suspense, Component } from "react";
import "./App.css";
import loadRemoteModule from "./loadRemoteModule";

// ── Dynamically load remote modules (on-demand, not at startup) ──
const RemoteHeader = React.lazy(
  loadRemoteModule(
    "http://localhost:3001/remoteEntry.js",
    "teamAHeader",
    "./Header"
  )
);
const RemoteProductList = React.lazy(
  loadRemoteModule(
    "http://localhost:3002/remoteEntry.js",
    "teamBProducts",
    "./ProductList"
  )
);

// ── Loading Skeleton ────────────────────────────────────────
const LoadingSkeleton = ({ type }) => (
  <div className={`mf-skeleton mf-skeleton--${type}`}>
    <div className="mf-skeleton__shimmer" />
    <div className="mf-skeleton__content">
      <div className="mf-skeleton__pulse" />
      <span className="mf-skeleton__text">Loading {type}…</span>
    </div>
  </div>
);

// ── Error Boundary ──────────────────────────────────────────
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mf-error">
          <div className="mf-error__icon">⚠️</div>
          <h3 className="mf-error__title">
            Failed to load <span>{this.props.name}</span>
          </h3>
          <p className="mf-error__message">
            The remote module is unavailable. Make sure all micro-frontends are running.
          </p>
          <code className="mf-error__detail">
            {this.state.error?.message || "Unknown error"}
          </code>
          <button
            className="mf-error__retry"
            onClick={() => {
              this.setState({ hasError: false, error: null });
            }}
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// ── Main App ────────────────────────────────────────────────
const App = () => {
  return (
    <div className="mf-app">
      {/* Remote Header from Team A (port 3001) */}
      <ErrorBoundary name="Header (Team A)">
        <Suspense fallback={<LoadingSkeleton type="header" />}>
          <RemoteHeader />
        </Suspense>
      </ErrorBoundary>

      {/* Architecture Banner */}
      <section className="mf-banner">
        <div className="mf-banner__inner">
          <h1 className="mf-banner__title">
            Micro-Frontend
            <span className="mf-banner__accent"> Architecture</span>
          </h1>
          <p className="mf-banner__desc">
            This page is composed of <strong>3 independently deployed apps</strong> stitched
            together at runtime using <strong>Webpack Module Federation</strong>.
          </p>

          <div className="mf-banner__chips">
            <div className="mf-banner__chip mf-banner__chip--shell">
              <span className="mf-banner__chip-dot" />
              Shell Host — <code>:3000</code>
            </div>
            <div className="mf-banner__chip mf-banner__chip--a">
              <span className="mf-banner__chip-dot" />
              Team A Header — <code>:3001</code>
            </div>
            <div className="mf-banner__chip mf-banner__chip--b">
              <span className="mf-banner__chip-dot" />
              Team B Products — <code>:3002</code>
            </div>
          </div>
        </div>
      </section>

      {/* Remote Product List from Team B (port 3002) */}
      <ErrorBoundary name="Product List (Team B)">
        <Suspense fallback={<LoadingSkeleton type="products" />}>
          <RemoteProductList />
        </Suspense>
      </ErrorBoundary>

      {/* Footer */}
      <footer className="mf-footer">
        <p>
          Built with <span className="mf-footer__heart">♥</span> using Webpack 5 Module Federation
        </p>
        <p className="mf-footer__sub">Each colored badge marks which team owns that section</p>
      </footer>
    </div>
  );
};

export default App;
