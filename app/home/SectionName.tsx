import type { Entries } from "../helpers/contentful"
import type { SectionNameFields } from "../helpers/types"

type Props = { data: Entries<SectionNameFields> }

export default function SectionName({ data }: Props) {
  const entry = data.items[0]
  if (!entry) return null

  const { name, subCopy } = entry.fields

  return (
    <div className="mb-8 text-center">
      <h2 className="uppercase">{name}</h2>
      {subCopy && <p className="uppercase">{subCopy}</p>}
    </div>
  )
}
