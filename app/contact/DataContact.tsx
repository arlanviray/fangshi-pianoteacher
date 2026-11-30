import MetaData from "../components/MetaData"
import type { Entries } from "../helpers/contentful"
import type { ContactFields } from "../helpers/types"

type Props = { data: Entries<ContactFields> }

export default function DataContact({ data }: Props) {
  const entry = data.items[0]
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
