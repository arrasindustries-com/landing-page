import { Component, type ReactNode } from "react";
import { nextReloadStep } from "@/lib/retry";

interface RouteErrorBoundaryProps {
  /**
   * Draws what is shown in place of a page that failed to load or to
   * render. `retry` tries the page again.
   */
  renderFallback: (retry: () => void) => ReactNode;
  /**
   * Called when a failed page is tried again or left, to clear what made it
   * fail (for a lazy page, the import that was rejected).
   */
  onReset?: () => void;
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  failed: boolean;
  /** A retry in place was already made since the boundary was mounted. */
  retried: boolean;
}

/**
 * Catches a page that throws while rendering or whose lazy chunk cannot be
 * fetched (for example a stale file name after a deploy), so the header and
 * footer stay on screen. RootLayout keys it by pathname: moving to another
 * page clears the error. The retry renders the page again without leaving
 * the application; if that was already tried it reloads the document.
 */
export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { failed: false, retried: false };

  static getDerivedStateFromError(): Pick<RouteErrorBoundaryState, "failed"> {
    return { failed: true };
  }

  retry = (): void => {
    if (nextReloadStep(this.state.retried, navigator.onLine) === "reload") {
      window.location.reload();
      return;
    }
    this.props.onReset?.();
    this.setState({ failed: false, retried: true });
  };

  componentWillUnmount(): void {
    if (this.state.failed) this.props.onReset?.();
  }

  render() {
    return this.state.failed ? this.props.renderFallback(this.retry) : this.props.children;
  }
}
