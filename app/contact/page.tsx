import PageTitle from "../components/PageTitle"
import { fetchEntries, queries } from "../helpers/contentful"
import type { ContactFields } from "../helpers/types"
import DataContact from "./DataContact"
import FormContact from "./FormContact"

export default async function Contact() {
  const data = await fetchEntries<ContactFields>(queries.contact)

  return (
    <>
      <PageTitle title="Contact" />

      <section>
        <div className="content">
          <DataContact initialData={data} />
          <div className="mx-auto max-w-lg pt-8">
            <FormContact />
          </div>
        </div>
      </section>
    </>
  )
}
