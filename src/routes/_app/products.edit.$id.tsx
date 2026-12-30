import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditProduct from "../../pages/products/EditProduct";

export const Route = createFileRoute("/_app/products/edit/$id")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditProduct />
    </ProtectedRoute>
  ),
});
