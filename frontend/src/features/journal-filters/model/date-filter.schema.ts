import { z } from 'zod'

export const dateFilterSchema = z.object({
  selectedDate: z
    .string()
    .regex(/^$|^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD format'),
})

export type DateFilterSchema = z.infer<typeof dateFilterSchema>