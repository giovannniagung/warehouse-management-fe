import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import MyMerchantProfile from "../../pages/MyMerchantProfile";

export const Route = createFileRoute("/_app/my-merchant")({
  component: () => (
    <ProtectedRoute roles={['keeper']}>
      <MyMerchantProfile />
    </ProtectedRoute>
  ),
});
