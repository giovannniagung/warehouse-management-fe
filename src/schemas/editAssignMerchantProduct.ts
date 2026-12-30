import { z } from "zod";

export const editAssignMerchantProduct = z.object({
  stock: z
    .number({
      error: (issue) =>
        issue.input === undefined ? "Stock is required" : "Stock must be a number",
    })
    .min(1, "Stock must be at least 1"),
});

export type EditAssignMerchantProductFormData = z.infer<typeof editAssignMerchantProduct>;
