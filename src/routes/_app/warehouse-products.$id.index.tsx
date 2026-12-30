import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import WarehouseProductList from "../../pages/warehouse_products/WarehouseProductList";

export const Route = createFileRoute("/_app/warehouse-products/$id/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <WarehouseProductList />
    </ProtectedRoute>
  ),
});
