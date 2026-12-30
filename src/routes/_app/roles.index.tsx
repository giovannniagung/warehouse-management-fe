import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import RoleList from "../../pages/roles/RoleList";

export const Route = createFileRoute("/_app/roles/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <RoleList />
    </ProtectedRoute>
  ),
});
