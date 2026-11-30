import PageTitle from "../components/PageTitle"
import { fetchEntries, queries } from "../helpers/contentful"
import type { AboutFields } from "../helpers/types"
import DataAbout from "./DataAbout"

export default async function About() {
  const data = await fetchEntries<AboutFields>(queries.about)

  return (
    <>
      <PageTitle title="About me" />

      <section>
        <div className="content max-md:!pt-0">
          <div className="grid gap-8 md:grid-cols-12">
            <DataAbout initialData={data} />
          </div>
        </div>
      </section>
    </>
  )
}
