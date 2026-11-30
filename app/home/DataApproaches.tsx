import type { Entries } from "../helpers/contentful"
import type { ApproachFields } from "../helpers/types"

type Props = { data: Entries<ApproachFields> }

export default function DataApproaches({ data }: Props) {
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
