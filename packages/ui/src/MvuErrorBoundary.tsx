import { Component } from "react";
import type { CSSProperties, ErrorInfo, ReactNode } from "react";

export interface MvuErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallbackTitle?: string;
  readonly resetKey?: string | number;
  readonly onError?: (error: Error, componentStack: string) => void;
}

interface MvuErrorBoundaryState {
  readonly hasError: boolean;
  readonly error: Error | null;
}

const CARD_STYLE: CSSProperties = {
  boxSizing: "border-box",
  margin: "12px",
  padding: "14px 16px",
  borderRadius: "8px",
  border: "1px solid rgba(239, 68, 68, 0.45)",
  backgroundColor: "rgba(30, 15, 20, 0.94)",
  color: "#fecaca",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  fontSize: "13px",
  lineHeight: "18px",
};

const TITLE_STYLE: CSSProperties = {
  margin: "0 0 6px 0",
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "20px",
  color: "#fee2e2",
};

const MESSAGE_STYLE: CSSProperties = {
  margin: "0 0 12px 0",
  fontSize: "12px",
  lineHeight: "17px",
  color: "#fca5a5",
  wordBreak: "break-word",
};

const RETRY_BUTTON_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "1px solid rgba(248, 113, 113, 0.6)",
  backgroundColor: "rgba(185, 28, 28, 0.85)",
  color: "#ffffff",
  fontSize: "12px",
  fontWeight: 600,
  lineHeight: "16px",
  cursor: "pointer",
};

export class MvuErrorBoundary extends Component<MvuErrorBoundaryProps, MvuErrorBoundaryState> {
  static getDerivedStateFromError(error: Error): MvuErrorBoundaryState {
    return { hasError: true, error };
  }

  constructor(props: MvuErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo.componentStack ?? "");
  }

  override componentDidUpdate(prevProps: Readonly<MvuErrorBoundaryProps>): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  private readonly handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  override render(): ReactNode {
    if (this.state.hasError) {
      const title = this.props.fallbackTitle ?? "UI Render Error";
      const message = this.state.error?.message || "An unexpected rendering error occurred.";

      return (
        <div role="alert" data-mvu-error-boundary="true" style={CARD_STYLE}>
          <div style={TITLE_STYLE}>{title}</div>
          <p style={MESSAGE_STYLE}>{message}</p>
          <button
            type="button"
            data-mvu-error-retry="true"
            style={RETRY_BUTTON_STYLE}
            onClick={this.handleRetry}
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
