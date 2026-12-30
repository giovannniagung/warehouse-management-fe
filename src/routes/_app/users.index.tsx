import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import UserList from "../../pages/users/UserList";

export const Route = createFileRoute("/_app/users/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <UserList />
    </ProtectedRoute>
  ),
});
