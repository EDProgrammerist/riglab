import { Component, type ReactNode } from "react";
import { Button } from "../components/ui/Button";
export class LoadBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="intro" role="alert">
        <h1>This page couldn’t load</h1>
        <p>Check your connection and reload to request a fresh copy.</p>
        <Button onClick={() => window.location.reload()}>Reload page</Button>
      </section>
    );
  }
}
