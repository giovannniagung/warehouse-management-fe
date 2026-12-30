import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import MerchantProductList from "../../pages/merchant_products/MerchantProductList";

export const Route = createFileRoute("/_app/merchant-products/$id/")({
  component: () => (
    <ProtectedRoute roles={['manager']}>
      <MerchantProductList />
    </ProtectedRoute>
  ),
});
