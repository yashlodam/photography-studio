import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-[#F7F4EF] px-6 py-24 text-center">
        <div className="max-w-md space-y-5">
          <AlertTriangle className="w-8 h-8 text-[#9A8170] mx-auto" strokeWidth={1.4} />
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#292522]">
            Something went wrong
          </h1>
          <p className="text-sm leading-relaxed text-[#766B63] font-light">
            We hit an unexpected issue while loading this page. Refreshing usually resolves it.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#292522] text-[#FFFFFF] text-[11px] uppercase tracking-[0.2em] hover:bg-[#9A8170] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              Refresh Page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center px-5 py-2.5 border border-[#292522]/30 text-[#292522] text-[11px] uppercase tracking-[0.2em] hover:bg-[#292522] hover:text-[#FFFFFF] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }
}
