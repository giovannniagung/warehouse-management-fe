import { createFileRoute } from "@tanstack/react-router";
import Unauthorized from "../../pages/Unauthorized";

export const Route = createFileRoute("/_app/unauthorized")({
  component: () => (
    <Unauthorized />
  ),
});
