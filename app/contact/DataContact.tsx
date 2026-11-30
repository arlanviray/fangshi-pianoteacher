"use client"

import MetaData from "../components/MetaData"
import type { Entries } from "../helpers/contentful"
import { queries } from "../helpers/contentful"
import type { ContactFields } from "../helpers/types"
import { useEntries } from "../helpers/useEntries"

type Props = { initialData: Entries<ContactFields> }

export default function DataContact({ initialData }: Props) {
  const data = useEntries(queries.contact, initialData)
  const entry = data?.items[0]
  if (!entry) return null

  const { metaTitle, metaDescription, header, subCopy } = entry.fields

  return (
    <>
      <MetaData title={metaTitle} description={metaDescription} />

      <h3 className="text-center">
        <span className="block text-xl font-semibold">{header}</span>
        {subCopy}
      </h3>
    </>
  )
}
