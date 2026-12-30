import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddUser from "../../pages/users/AddUser";

export const Route = createFileRoute("/_app/users/add")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddUser />
    </ProtectedRoute>
  ),
});
