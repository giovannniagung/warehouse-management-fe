import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import OverviewMerchant from "../../pages/OverviewMerchant";

export const Route = createFileRoute("/_app/overview-merchant")({
  component: () => (
    <ProtectedRoute roles={['keeper']}>
      <OverviewMerchant />
    </ProtectedRoute>
  ),
});
