import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import AddTransaction from "../../pages/transactions/AddTransaction";
import TransactionProvider from "../../providers/TransactionProvider";

export const Route = createFileRoute("/_app/transactions/add")({
  component: () => (
    <ProtectedRoute roles={['keeper']}>
      <TransactionProvider>
        <AddTransaction />
      </TransactionProvider>
    </ProtectedRoute>
  ),
});
