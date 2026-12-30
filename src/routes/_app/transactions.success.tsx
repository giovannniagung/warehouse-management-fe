import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import TransactionSuccess from "../../pages/transactions/TransactionSuccess";

export const Route = createFileRoute("/_app/transactions/success")({
  component: () => (
    <ProtectedRoute roles={['keeper']}>
      <TransactionSuccess />
    </ProtectedRoute>
  ),
});
