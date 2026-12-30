import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditCategory from "../../pages/categories/EditCategory";

export const Route = createFileRoute("/_app/categories/edit/$id")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditCategory />
    </ProtectedRoute>
  ),
});
