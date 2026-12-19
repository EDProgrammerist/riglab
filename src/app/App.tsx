import { useLocation } from "react-router";
import { LoadBoundary } from "./LoadBoundary";
import { AppShell } from "./AppShell";
import { AppRoutes } from "./routes";
export function App() {
  const { pathname } = useLocation();
  return (
    <AppShell>
      <LoadBoundary key={pathname}>
        <AppRoutes />
      </LoadBoundary>
    </AppShell>
  );
}
