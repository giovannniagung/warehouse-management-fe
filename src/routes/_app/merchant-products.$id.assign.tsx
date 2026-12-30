import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddAssignProduct from "../../pages/merchant_products/AssignProduct";

export const Route = createFileRoute("/_app/merchant-products/$id/assign")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddAssignProduct />
    </ProtectedRoute>
  ),
});
