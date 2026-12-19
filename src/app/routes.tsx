import { Link, Route, Routes } from "react-router";
export function NotFound() {
  return (
    <section className="intro">
      <span className="kicker">404</span>
      <h1>Page not found</h1>
      <p>This address doesn’t match a lesson or lab.</p>
      <Link to="/">Return to course</Link>
    </section>
  );
}
export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <section className="intro">
            <span className="kicker">RigLab / Field guide</span>
            <h1>Inside a gaming PC</h1>
            <p>
              Follow a game from storage to the screen. Explore the parts that
              process each frame and the systems that keep them running.
            </p>
          </section>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
