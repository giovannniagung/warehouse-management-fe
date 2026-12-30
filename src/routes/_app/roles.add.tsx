import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddRole from "../../pages/roles/AddRole";

export const Route = createFileRoute("/_app/roles/add")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddRole />
    </ProtectedRoute>
  ),
});
