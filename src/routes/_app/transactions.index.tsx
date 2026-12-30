import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import TransactionList from "../../pages/transactions/TransactionList";

export const Route = createFileRoute("/_app/transactions/")({
  component: () => (
    <ProtectedRoute roles={['keeper']}>
      <TransactionList />
    </ProtectedRoute>
  ),
});
