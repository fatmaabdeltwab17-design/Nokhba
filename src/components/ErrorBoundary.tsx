import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#16181B] text-[#F6F2E9]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A464] mb-4">
            NOKHBAT ALASEMA
          </p>
          <h1 className="font-display text-3xl sm:text-4xl mb-4">
            Something interrupted this gallery view.
          </h1>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            className="min-h-[48px] px-6 py-2.5 btn-luxury-primary text-sm"
          >
            Return to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
