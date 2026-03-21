import { Component, type ErrorInfo, lazy, Suspense } from 'react';
import type { ErrorBoundaryProps, ErrorBoundaryState } from '@components/ErrorBoundary/types.ts';
import { Loading } from '@components/Loading';

const Fallback = lazy(() => import('../Fallback/Fallback'));

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Suspense fallback={<Loading />}>
          <Fallback error={this.state.error!} />
        </Suspense>
      );
    }

    return this.props.children;
  }
}
