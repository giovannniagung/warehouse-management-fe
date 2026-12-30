import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditAssignProduct from "../../pages/merchant_products/EditAssignProduct";

export const Route = createFileRoute("/_app/merchant-products/$merchantId/edit-assign/$productId")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditAssignProduct />
    </ProtectedRoute>
  ),
});
