import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditWarehouse from "../../pages/warehouses/EditWarehouse";

export const Route = createFileRoute("/_app/warehouses/edit/$id")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditWarehouse />
    </ProtectedRoute>
  ),
});
