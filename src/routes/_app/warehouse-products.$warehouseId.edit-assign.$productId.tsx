import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditWarehouseProduct from "../../pages/warehouse_products/EditWarehouseProduct";

export const Route = createFileRoute("/_app/warehouse-products/$warehouseId/edit-assign/$productId")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditWarehouseProduct />
    </ProtectedRoute>
  ),
});
