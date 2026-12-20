import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  /** Shown in place of the page when it fails to load or to render. */
  fallback: ReactNode;
  children: ReactNode;
}

interface State {
  failed: boolean;
}

/**
 * Catches a page that fails to load (for example a script the network
 * dropped, or one removed by a new deploy) or throws while rendering, so the
 * header stays usable and the visitor sees a message, not a blank screen.
 * RootLayout gives it the pathname as key, so the other pages stay
 * reachable. A page whose script failed loads again only after a reload,
 * which is what the message asks for.
 */
export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page failed to render:", error, info.componentStack);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
