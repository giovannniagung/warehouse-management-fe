import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddProduct from "../../pages/products/AddProduct";

export const Route = createFileRoute("/_app/products/add")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddProduct />
    </ProtectedRoute>
  ),
});
