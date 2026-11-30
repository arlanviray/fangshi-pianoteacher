export type ContactInput = { name: string; email: string; message: string }

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

/** Field errors for the contact form; an empty object means it can be sent */
export const validateContact = ({
  name,
  email,
  message,
}: ContactInput): ContactErrors => {
  const errors: ContactErrors = {}
  if (!name.trim()) errors.name = "Name field is required."
  if (!email.trim()) errors.email = "Email field is required."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = "Please enter a valid email address."
  if (!message.trim()) errors.message = "Message field is required."
  return errors
}

/** The server's reply uses <br> for line breaks; split it into plain lines */
export const replyLines = (message: string) =>
  message.split(/<br\s*\/?>/i).filter((line) => line.trim() !== "")
