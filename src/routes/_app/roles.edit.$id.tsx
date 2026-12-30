import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditRole from "../../pages/roles/EditRole";

export const Route = createFileRoute("/_app/roles/edit/$id")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditRole />
    </ProtectedRoute>
  ),
});
