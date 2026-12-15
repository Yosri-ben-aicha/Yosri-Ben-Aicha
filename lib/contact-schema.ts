/**
 * Validation shared by the contact form (client) and the route handler (server).
 * Kept dependency-free on purpose.
 */

export const limits = {
  name: 100,
  email: 254,
  messageMin: 10,
  messageMax: 5000,
} as const;

export type ContactField = "name" | "email" | "message";
export type ContactInput = Record<ContactField, string>;
export type ContactStatus =
  "sent" | "invalid" | "rate_limited" | "unavailable" | "error" | "forbidden";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactInput): ContactField[] {
  const errors: ContactField[] = [];
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (!name || name.length > limits.name) errors.push("name");
  if (!EMAIL.test(email) || email.length > limits.email) errors.push("email");
  if (message.length < limits.messageMin || message.length > limits.messageMax) {
    errors.push("message");
  }
  return errors;
}

/** Anchor on /contact used to show a status without JavaScript (`:target`). */
export const statusAnchor: Record<ContactStatus, string> = {
  sent: "form-sent",
  invalid: "form-invalid",
  rate_limited: "form-rate-limited",
  unavailable: "form-unavailable",
  error: "form-error",
  forbidden: "form-error",
};
