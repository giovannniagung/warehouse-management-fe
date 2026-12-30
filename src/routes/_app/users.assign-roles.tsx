import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AssignUserRoles from "../../pages/user_roles/AssignUserRoles";

export const Route = createFileRoute("/_app/users/assign-roles")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AssignUserRoles />
    </ProtectedRoute>
  ),
});
