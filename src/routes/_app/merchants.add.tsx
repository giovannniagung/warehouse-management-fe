import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddMerchant from "../../pages/merchants/AddMerchant";

export const Route = createFileRoute("/_app/merchants/add")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <AddMerchant />
    </ProtectedRoute>
  ),
});
