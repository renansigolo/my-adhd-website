import z from "zod/v4"

import { routing } from "@/i18n/routing"

export type ContactFormState = {
  success: boolean
  message?: string
  errors?: [keyof ContactFormSchema][]
} | null

// Also set as `maxLength` on the inputs, so the browser stops typing at the limit
export const NAME_MAX_LENGTH = 100
export const MESSAGE_MAX_LENGTH = 5000

// Name and message go into the HTML body of the contact email, so they can't contain tags
const noHtmlTags = /^[^<>]*$/

export const contactFormSchema = z.object({
  name: z.string().trim().min(2).max(NAME_MAX_LENGTH).regex(noHtmlTags),
  language: z.enum(routing.locales),
  email: z.email().trim(),
  message: z.string().trim().min(20).max(MESSAGE_MAX_LENGTH).regex(noHtmlTags),
  // Honeypot: hidden from people, so only bots fill it in
  website: z.string().optional(),
})

export type ContactFormSchema = z.infer<typeof contactFormSchema>
