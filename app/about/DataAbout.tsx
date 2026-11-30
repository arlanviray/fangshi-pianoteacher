"use client"

import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
import MetaData from "../components/MetaData"
import type { Entries } from "../helpers/contentful"
import { queries } from "../helpers/contentful"
import type { AboutFields } from "../helpers/types"
import { useEntries } from "../helpers/useEntries"

type Props = { initialData: Entries<AboutFields> }

export default function DataAbout({ initialData }: Props) {
  const data = useEntries(queries.about, initialData)
  const entry = data?.items[0]
  if (!entry) return null

  const { metaTitle, metaDescription, header, description } = entry.fields
  const image = data.includes?.Asset?.[0]?.fields.file.url

  return (
    <>
      <MetaData title={metaTitle} description={metaDescription} />

      <div className="max-md:-mx-5 max-md:flex max-md:justify-center md:col-span-4">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element -- static export can't optimise remote images
          <img src={image} alt="FangShi about" className="w-full" />
        )}
      </div>
      <div className="md:col-span-8">
        <h3 className="text-4xl font-bold">{header}</h3>
        <div className="multiparagraphs mt-4">
          {documentToReactComponents(description)}
        </div>
      </div>
    </>
  )
}
