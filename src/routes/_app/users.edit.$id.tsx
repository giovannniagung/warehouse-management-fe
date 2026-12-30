import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditUser from "../../pages/users/EditUser";

export const Route = createFileRoute("/_app/users/edit/$id")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditUser />
    </ProtectedRoute>
  ),
});
