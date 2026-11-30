import type { Document } from "@contentful/rich-text-types"

// Field shapes of the Contentful content types this site uses

export type Meta = { metaTitle: string; metaDescription: string }

export type HeadingsFields = Meta & {
  subHeading?: string
  mainTitle: string
  subCopy?: string
  promoBox?: string
}

export type ApproachFields = { title: string; info: string }

export type TestimonialFields = { name: string; description: Document }

export type SectionNameFields = { name: string; subCopy?: string }

export type AboutFields = Meta & { header: string; description: Document }

export type ContactFields = Meta & { header: string; subCopy?: string }
