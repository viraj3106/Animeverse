import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090B10] text-[#F5F5F5] flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md w-full bg-[#181E2B] border border-red-500/40 rounded-2xl p-8 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-4 text-red-400 text-2xl font-bold">
              !
            </div>
            <h1 className="text-xl font-extrabold text-white mb-2">Something went wrong</h1>
            <p className="text-xs text-[#969DAA] mb-4">
              An unexpected error occurred while loading the battlefield interface.
            </p>
            {this.state.error && (
              <pre className="text-left bg-black/50 p-3 rounded-lg text-[11px] text-red-300 overflow-x-auto mb-6 whitespace-pre-wrap break-all border border-red-900/40">
                {this.state.error.toString()}
              </pre>
            )}
            <button
              onClick={() => {
                window.location.reload();
              }}
              className="w-full py-3 rounded-xl bg-[#45A7FF] text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
