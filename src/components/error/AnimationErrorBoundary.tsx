import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class AnimationErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // You can log the error to an error reporting service
    console.error('Animation Error:', error);
    console.error('Error Info:', errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return this.props.fallback || (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gray-50 dark:bg-gray-900">
          {/* Simple subtle pattern as fallback */}
          <div className="absolute inset-0 opacity-5">
            <div className="w-full h-full" style={{ 
              backgroundImage: 'linear-gradient(135deg, #0002 25%, transparent 25%), linear-gradient(225deg, #0002 25%, transparent 25%), linear-gradient(45deg, #0002 25%, transparent 25%), linear-gradient(315deg, #0002 25%, transparent 25%)',
              backgroundPosition: '10px 0, 10px 0, 0 0, 0 0',
              backgroundSize: '20px 20px',
              backgroundRepeat: 'repeat'
            }}></div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default AnimationErrorBoundary;
