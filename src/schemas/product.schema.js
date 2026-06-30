import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  description: z.string().trim().optional().default(''),
  price: z.number().nonnegative('Price must be non-negative'),
  stock: z.number().int('Stock must be an integer').nonnegative('Stock must be non-negative').optional().default(0),
});

export const updateProductSchema = createProductSchema.partial();