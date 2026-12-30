import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddCategory from "../../pages/categories/AddCategory";

export const Route = createFileRoute("/_app/categories/add")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddCategory />
    </ProtectedRoute>
  ),
});
