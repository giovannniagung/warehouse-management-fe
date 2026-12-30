import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import EditMerchant from "../../pages/merchants/EditMerchant";

export const Route = createFileRoute("/_app/merchants/edit/$id")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <EditMerchant />
    </ProtectedRoute>
  ),
});
