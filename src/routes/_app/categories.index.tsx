import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import CategoryList from "../../pages/categories/CategoryList";

export const Route = createFileRoute("/_app/categories/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <CategoryList />
    </ProtectedRoute>
  ),
});
