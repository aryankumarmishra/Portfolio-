import { z } from 'zod'

const shortText = (minimum: number, maximum: number) => z.string().trim().min(minimum).max(maximum).refine(value => !/[\r\n]/.test(value), 'Use a single line.')

export const contactSchema = z.object({
  name: shortText(2, 80),
  email: z.email().trim().max(254),
  subject: shortText(3, 120),
  message: z.string().trim().min(10, 'Enter at least 10 characters.').max(3000),
  website: z.string().max(400).optional(),
})
export type ContactInput = z.infer<typeof contactSchema>
