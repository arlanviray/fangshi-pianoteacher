// Content comes from the Contentful Delivery API (read-only). Pages fetch it only at
// build time, so it's in the static HTML and the keys never reach the browser.
// Edits in Contentful show up after the next build and deploy.

export type Entry<Fields> = { sys: { id: string }; fields: Fields }

export type Asset = { fields: { title?: string; file: { url: string } } }

export type Entries<Fields> = {
  items: Entry<Fields>[]
  includes?: { Asset?: Asset[] }
}

/** Delivery API URL for an entries query, e.g. "content_type=about" */
export const entriesUrl = (
  query: string,
  space = process.env.CONTENTFUL_SPACE_ID,
  token = process.env.CONTENTFUL_ACCESS_TOKEN,
) =>
  `https://cdn.contentful.com/spaces/${space}/entries?access_token=${token}&${query}`

/** Fetches entries at build time, failing the build if Contentful can't be reached */
export const fetchEntries = async <Fields>(
  query: string,
): Promise<Entries<Fields>> => {
  const res = await fetch(entriesUrl(query))
  if (!res.ok) {
    throw new Error(`Contentful request failed (${res.status}) for ${query}`)
  }
  return res.json()
}

/** Queries used across the site; entry ids come from Contentful */
export const queries = {
  headings: "content_type=homeHeadings&order=sys.createdAt",
  approaches: "content_type=homeApproaches&order=sys.createdAt",
  testimonials: "content_type=homeTestimonials&order=sys.createdAt",
  sectionName: (entryId: string) =>
    `content_type=homeSectionName&sys.id=${entryId}`,
  about: "content_type=about&sys.id=5gqeuG7ZitiSN7RjWIWrQW",
  contact: "content_type=contact&sys.id=7LQb1Ost5p8iyXyJFoK6km",
}
