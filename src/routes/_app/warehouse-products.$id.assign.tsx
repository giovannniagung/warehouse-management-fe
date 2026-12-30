import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AssignWarehouseProduct from "../../pages/warehouse_products/AssignProduct";

export const Route = createFileRoute("/_app/warehouse-products/$id/assign")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AssignWarehouseProduct />
    </ProtectedRoute>
  ),
});
