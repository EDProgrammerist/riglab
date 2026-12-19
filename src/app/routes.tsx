import { lazy, Suspense } from "react";
import { Link, Navigate, Route, Routes, useParams } from "react-router";
import { getLesson } from "../content";
import { LearnPage } from "../features/course/LearnPage";
const LabsPage = lazy(() => import("../features/labs/LabsPage"));
const AirflowLab = lazy(() => import("../features/labs/airflow/AirflowLab"));
const CompatibilityLab = lazy(
  () => import("../features/labs/compatibility/CompatibilityLab"),
);
function NotFound() {
  return (
    <section className="intro">
      <span className="kicker">404</span>
      <h1>Page not found</h1>
      <p>This address doesn’t match a lesson or lab.</p>
      <Link to="/">Return to course</Link>
    </section>
  );
}
function LessonRoute() {
  const { lessonId } = useParams();
  const lesson = lessonId && getLesson(lessonId);
  return lesson ? <LearnPage lesson={lesson} /> : <NotFound />;
}
export function AppRoutes() {
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Routes>
        <Route path="/" element={<Navigate to="/learn/pc-anatomy" replace />} />
        <Route
          path="/learn"
          element={<Navigate to="/learn/pc-anatomy" replace />}
        />
        <Route path="/learn/:lessonId" element={<LessonRoute />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/labs" element={<LabsPage />} />
        <Route path="/labs/compatibility" element={<CompatibilityLab />} />
        <Route path="/labs/airflow" element={<AirflowLab />} />
      </Routes>
    </Suspense>
  );
}
