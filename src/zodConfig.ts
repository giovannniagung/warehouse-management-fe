import { z } from "zod";

// Keep "Required" for missing values; Zod 4 otherwise shows its internal type message.
z.config({
  customError: (issue) => (issue.input === undefined ? "Required" : undefined),
});
