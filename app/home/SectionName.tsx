"use client"

import type { Entries } from "../helpers/contentful"
import { queries } from "../helpers/contentful"
import type { SectionNameFields } from "../helpers/types"
import { useEntries } from "../helpers/useEntries"

type Props = { entryId: string; initialData: Entries<SectionNameFields> }

export default function SectionName({ entryId, initialData }: Props) {
  const data = useEntries(queries.sectionName(entryId), initialData)
  const entry = data?.items[0]
  if (!entry) return null

  const { name, subCopy } = entry.fields

  return (
    <div className="mb-8 text-center">
      <h2 className="uppercase">{name}</h2>
      {subCopy && <p className="uppercase">{subCopy}</p>}
    </div>
  )
}
