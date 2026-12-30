import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import TransactionDetails from "../../pages/transactions/TransactionDetails";

export const Route = createFileRoute("/_app/transactions/details/$id")({
  component: () => (
    <ProtectedRoute roles={['keeper']}>
      <TransactionDetails />
    </ProtectedRoute>
  ),
});
