import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import WarehouseList from "../../pages/warehouses/WarehouseList";

export const Route = createFileRoute("/_app/warehouses/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <WarehouseList />
    </ProtectedRoute>
  ),
});
