"use client"

import type { Entries } from "../helpers/contentful"
import { queries } from "../helpers/contentful"
import type { ApproachFields } from "../helpers/types"
import { useEntries } from "../helpers/useEntries"

type Props = { initialData: Entries<ApproachFields> }

export default function DataApproaches({ initialData }: Props) {
  const data = useEntries(queries.approaches, initialData)
  if (!data) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {data.items.map((item) => (
        <div key={item.sys.id} className="bg-white p-4">
          <p className="mb-2 font-semibold uppercase text-primary">
            {item.fields.title}
          </p>
          <div>{item.fields.info}</div>
        </div>
      ))}
    </div>
  )
}
