import z from "zod/v4"

export type ContactFormState = {
  success: boolean
  message?: string
  errors?: [keyof ContactFormSchema][]
} | null

// Name and message go into the HTML body of the contact email, so they can't contain tags
const noHtmlTags = /^[^<>]*$/

export const contactFormSchema = z.object({
  name: z.string().min(2).trim().regex(noHtmlTags),
  language: z.string(),
  email: z.email().trim(),
  message: z.string().min(20).regex(noHtmlTags),
})

export type ContactFormSchema = z.infer<typeof contactFormSchema>
