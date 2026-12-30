import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import ProductList from "../../pages/products/ProductList";

export const Route = createFileRoute("/_app/products/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <ProductList />
    </ProtectedRoute>
  ),
});
