import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import Overview from "../../pages/Overview";

export const Route = createFileRoute("/_app/overview")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <Overview />
    </ProtectedRoute>
  ),
});
