"use client"

import { type FormEvent, useState } from "react"
import {
  type ContactErrors,
  replyLines,
  validateContact,
} from "../helpers/contactForm"

const fallbackError = "Something went wrong!<br>Please try again later."

export default function FormContact() {
  const [errors, setErrors] = useState<ContactErrors>({})
  const [reply, setReply] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const input = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    }

    const fieldErrors = validateContact(input)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length > 0) return

    setSubmitting(true)
    try {
      const response = await fetch("/ContactEnquiry.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      })
      const data: { message?: string } = await response.json()
      setReply(data.message || fallbackError)
    } catch (error) {
      console.warn(error)
      setReply(fallbackError)
    } finally {
      setSubmitting(false)
    }
  }

  if (reply) {
    // the reply is shown as text, never as HTML
    return (
      <p
        className="text-center text-xl font-semibold text-secondary"
        role="status"
      >
        {replyLines(reply).map((line, index) => (
          <span key={index} className="block">
            {line}
          </span>
        ))}
      </p>
    )
  }

  return (
    <form className="contactform" onSubmit={handleSubmit} noValidate>
      <div className="pb-3">
        <input
          type="text"
          name="name"
          id="name"
          placeholder="NAME"
          aria-label="Name"
          autoComplete="name"
        />
        <p className="errfield">{errors.name}</p>
      </div>
      <div className="pb-3">
        <input
          type="email"
          name="email"
          id="email"
          placeholder="EMAIL"
          aria-label="Email"
          autoComplete="email"
        />
        <p className="errfield">{errors.email}</p>
      </div>
      <div className="pb-3">
        <textarea
          name="message"
          id="message"
          placeholder="MESSAGE"
          aria-label="Message"
        ></textarea>
        <p className="errfield">{errors.message}</p>
      </div>
      <div className="text-right">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl border-2 border-secondary bg-tertiary px-4 py-2 text-xl font-bold text-white"
        >
          {submitting ? "Submitting..." : "SUBMIT"}
        </button>
      </div>
    </form>
  )
}
