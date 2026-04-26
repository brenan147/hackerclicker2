import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Uncaught error in ErrorBoundary:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-4">
          <div className="max-w-lg w-full rounded-2xl border border-slate-700 bg-slate-900/95 p-8 shadow-2xl">
            <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
            <p className="text-sm text-slate-300 mb-6">
              The app encountered an unexpected error. Reloading may fix the issue.
            </p>
            <pre className="overflow-x-auto rounded-xl bg-slate-800 p-3 text-xs text-slate-300">
              {String(this.state.error)}
            </pre>
            <button
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
