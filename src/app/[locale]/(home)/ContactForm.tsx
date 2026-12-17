"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Locale } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { sendContactEmail } from "@/app/[locale]/(home)/actions"
import {
  ContactFormSchema,
  contactFormSchema,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/app/[locale]/(home)/types"
import { CardSuccess } from "@/components/CardSuccess"
import { Spinner } from "@/components/Spinner"
import { routing } from "@/i18n/routing"
import { showErrorMessage } from "@/lib/helpers"

/** Name a language in that language (e.g. "pt-BR" → "Português (Brasil)") */
const languageLabel = (language: string) => {
  const name = new Intl.DisplayNames([language], { type: "language" }).of(language) ?? language
  return name.charAt(0).toLocaleUpperCase(language) + name.slice(1)
}

const styles = {
  formLabel: "block text-sm font-medium text-gray-700",
  formField:
    "block w-full rounded-md border-gray-300 px-4 py-3 shadow-xs focus:border-purple-500 focus:ring-purple-500 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed",
  formSelect:
    "w-full rounded-md border-gray-300 px-4 py-3 shadow-xs text-gray-500 focus:border-purple-500 focus:ring-purple-500 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed",
  errorLabel: "mt-2 ml-2 text-red-900",
  btnSubmit:
    "inline-flex w-full items-center justify-center rounded-md border border-transparent bg-pink-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-pink-700 hover:cursor-pointer focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:outline-hidden disabled:bg-pink-600/50 disabled:cursor-not-allowed",
}

type ContactFormProps = {
  locale: Locale
  translated: {
    language: string
    name: { title: string; placeholder: string; error: string }
    email: { title: string; placeholder: string; error: string }
    message: { title: string; placeholder: string; error: string }
    submit: string
  }
}

export const ContactForm = ({ locale, translated }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = async (data: ContactFormSchema) => {
    setIsSubmitting(true)

    try {
      const response = await sendContactEmail(data)

      // Error handling of the server action response
      // Includes failures without field errors (e.g. the email couldn't be sent)
      if (!response.success) {
        for (const errorField of response.errors ?? []) {
          setError(errorField, { type: "root.serverError" })
        }
        throw new Error("An error occurred while sending your message.")
      }

      setIsSuccess(true)
      reset()
    } catch (error) {
      showErrorMessage(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {isSubmitting ? (
        <div className="grid h-96 place-items-center">
          <Spinner show />
        </div>
      ) : isSuccess ? (
        <CardSuccess />
      ) : (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
            <div>
              <label className={styles.formLabel} htmlFor="name">
                {translated.name.title}
              </label>
              <div className="mt-1" data-test="form-name">
                <input
                  aria-describedby={errors.name ? "name-error" : undefined}
                  aria-invalid={!!errors.name}
                  autoComplete="name"
                  className={styles.formField}
                  id="name"
                  maxLength={NAME_MAX_LENGTH}
                  placeholder={translated.name.placeholder}
                  type="text"
                  {...register("name")}
                />
                {errors.name && (
                  <p className={styles.errorLabel} id="name-error">
                    {translated.name.error}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className={styles.formLabel} htmlFor="language">
                {translated.language}
              </label>
              <div className="mt-1">
                <select
                  className={styles.formSelect}
                  defaultValue={locale}
                  id="language"
                  {...register("language")}
                >
                  {routing.locales.map((language) => (
                    <option key={language} value={language}>
                      {languageLabel(language)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={styles.formLabel} htmlFor="email">
                {translated.email.title}
              </label>
              <div className="mt-1" data-test="form-email">
                <input
                  aria-describedby={errors.email ? "email-error" : undefined}
                  aria-invalid={!!errors.email}
                  autoComplete="email"
                  className={styles.formField}
                  id="email"
                  placeholder={translated.email.placeholder}
                  type="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className={styles.errorLabel} id="email-error">
                    {translated.email.error}
                  </p>
                )}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={styles.formLabel} htmlFor="message">
                {translated.message.title}
              </label>
              <div className="mt-1" data-test="form-textarea">
                <textarea
                  aria-describedby={errors.message ? "message-error" : undefined}
                  aria-invalid={!!errors.message}
                  className={styles.formField}
                  id="message"
                  maxLength={MESSAGE_MAX_LENGTH}
                  placeholder={translated.message.placeholder}
                  rows={4}
                  {...register("message")}
                />
                {errors.message && (
                  <p className={styles.errorLabel} id="message-error">
                    {translated.message.error}
                  </p>
                )}
              </div>
            </div>

            {/* Honeypot: people never see or reach this field, bots usually fill it in */}
            <div aria-hidden="true" className="absolute left-[-9999px]">
              <label htmlFor="website">Website</label>
              <input
                autoComplete="off"
                id="website"
                tabIndex={-1}
                type="text"
                {...register("website")}
              />
            </div>

            <div className="sm:col-span-2">
              <button className={styles.btnSubmit} type="submit">
                {translated.submit}
              </button>
            </div>
          </fieldset>
        </form>
      )}
    </>
  )
}
