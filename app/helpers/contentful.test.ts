import { afterEach, describe, expect, it, vi } from "vitest"
import { entriesUrl, fetchEntries, queries } from "./contentful"

describe("entriesUrl", () => {
  it("builds a Delivery API URL for the space, token and query", () => {
    expect(entriesUrl(queries.about, "space1", "token1")).toBe(
      "https://cdn.contentful.com/spaces/space1/entries?access_token=token1&content_type=about&sys.id=5gqeuG7ZitiSN7RjWIWrQW",
    )
  })

  it("puts the entry id into section name queries", () => {
    expect(queries.sectionName("abc")).toBe(
      "content_type=homeSectionName&sys.id=abc",
    )
  })
})

describe("fetchEntries", () => {
  afterEach(() => vi.unstubAllGlobals())

  it("returns the entries", async () => {
    const entries = { items: [{ sys: { id: "1" }, fields: { name: "Hi" } }] }
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => entries }),
    )
    await expect(fetchEntries(queries.contact)).resolves.toEqual(entries)
  })

  it("fails the build when Contentful returns an error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 401 }),
    )
    await expect(fetchEntries(queries.contact)).rejects.toThrow(
      "Contentful request failed (401)",
    )
  })
})
