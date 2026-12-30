import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import MerchantList from "../../pages/merchants/MerchantList";

export const Route = createFileRoute("/_app/merchants/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <MerchantList />
    </ProtectedRoute>
  ),
});
