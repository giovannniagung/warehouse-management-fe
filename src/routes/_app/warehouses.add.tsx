import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddWarehouse from "../../pages/warehouses/AddWarehouse";

export const Route = createFileRoute("/_app/warehouses/add")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddWarehouse />
    </ProtectedRoute>
  ),
});
