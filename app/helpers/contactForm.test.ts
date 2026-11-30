import { describe, expect, it } from "vitest"
import { replyLines, validateContact } from "./contactForm"

const valid = { name: "Ana", email: "ana@example.com", message: "Hello" }

describe("validateContact", () => {
  it("accepts a complete form", () => {
    expect(validateContact(valid)).toEqual({})
  })

  it("requires every field, ignoring spaces", () => {
    expect(validateContact({ name: " ", email: "", message: "\n" })).toEqual({
      name: "Name field is required.",
      email: "Email field is required.",
      message: "Message field is required.",
    })
  })

  it("rejects an email address without an @ or a domain", () => {
    for (const email of ["ana", "ana@", "ana@example", "ana @example.com"]) {
      expect(validateContact({ ...valid, email }).email).toBe(
        "Please enter a valid email address.",
      )
    }
  })
})

describe("replyLines", () => {
  it("splits the server's reply on <br>", () => {
    expect(
      replyLines("Thank you for contacting me!<br>I'll get back to you."),
    ).toEqual(["Thank you for contacting me!", "I'll get back to you."])
  })

  it("keeps markup as plain text instead of HTML", () => {
    expect(replyLines("<b>hi</b>")).toEqual(["<b>hi</b>"])
  })
})
