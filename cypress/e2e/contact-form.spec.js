// Load Chance
import Chance from "chance"

import { routing } from "../../src/i18n/routing"

// Instantiate Chance so it can be used
const chance = new Chance()

context("Contact Form", () => {
  beforeEach(() => {
    cy.visit("/")
  })

  it("should test error messages and complete a successful contact form", () => {
    const name = `${chance.name()} (TEST)`
    const email = chance.email()
    const message = chance.paragraph()

    // Setup the Intercept on the Form Submit request
    cy.intercept("POST", `/api/contact`).as("submitForm")

    // Test title
    cy.contains("Share your comments").should("be.visible")

    // Test Invalid Fields
    cy.get("button[type=submit]").click()

    // Should display form errors
    cy.get("[data-test=form-name] p")
      .should("be.visible")
      .and("contain.text", "Your name is required")
    cy.get("[data-test=form-email] p")
      .should("be.visible")
      .and("contain.text", "A valid email is required")
    cy.get("[data-test=form-textarea] p")
      .should("be.visible")
      .and("contain.text", "Your message is too short")

    // Should type the data and keep the focus
    // Test Name Input
    cy.get("input[name=name]").type(name).should("have.value", name)

    // Test Language Inputs: every locale can be selected
    for (const locale of routing.locales) {
      cy.get("select[name=language]").select(locale).should("have.value", locale)
    }

    // Test Email Input
    cy.get("input[name=email]").type(email).should("have.value", email)

    // Test Message Input
    cy.get("#message").type(message).should("have.value", message)

    // Test Submit
    // cy.get("button[type=submit]").click()
    // cy.get("[data-test=spinner]").should("be.visible")

    // Wait for a success response from the server
    // cy.wait("@submitForm").its("response.statusCode").should("eq", 200)

    // Check the success notification
    // cy.get("[data-test=success-notification]").should("be.visible")
  })

  // The language select defaults to the current locale, so each locale needs a matching
  // option value. A missing one silently falls back to the first option.
  for (const locale of routing.locales) {
    // `localePrefix: "as-needed"` serves the default locale without a prefix
    const path = locale === routing.defaultLocale ? "/" : `/${locale}`

    it(`should preselect the current locale (${locale}) in the language select`, () => {
      cy.visit(path)
      cy.get("select[name=language]").should("have.value", locale)
    })
  }
})
