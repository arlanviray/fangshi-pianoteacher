import { Pacifico } from "next/font/google"
import DataApproaches from "./home/DataApproaches"
import DataHeadings from "./home/DataHeadings"
import DataTestimonials from "./home/DataTestimonials"
import SectionName from "./home/SectionName"
import { fetchEntries, queries } from "./helpers/contentful"
import type {
  ApproachFields,
  HeadingsFields,
  SectionNameFields,
  TestimonialFields,
} from "./helpers/types"

const pacifico = Pacifico({ subsets: ["latin"], weight: "400" })

// Contentful entry ids of the two section headings on the home page
const approachSectionId = "5LUAXQQR9WAeEU3WfMpkws"
const testimonialSectionId = "6L0S4XKfbEHnVZa3IHEHkK"

export default async function Home() {
  const [headings, approaches, testimonials, approachName, testimonialName] =
    await Promise.all([
      fetchEntries<HeadingsFields>(queries.headings),
      fetchEntries<ApproachFields>(queries.approaches),
      fetchEntries<TestimonialFields>(queries.testimonials),
      fetchEntries<SectionNameFields>(queries.sectionName(approachSectionId)),
      fetchEntries<SectionNameFields>(
        queries.sectionName(testimonialSectionId),
      ),
    ])

  return (
    <>
      <section className="relative">
        <DataHeadings
          initialData={headings}
          fontPacifico={pacifico.className}
        />
      </section>

      <section className="bg-tertiary">
        <div className="content">
          <SectionName entryId={approachSectionId} initialData={approachName} />
          <DataApproaches initialData={approaches} />
        </div>
      </section>

      <section>
        <div className="content">
          <SectionName
            entryId={testimonialSectionId}
            initialData={testimonialName}
          />
          <div className="relative">
            <DataTestimonials
              initialData={testimonials}
              fontPacifico={pacifico.className}
            />
          </div>
        </div>
      </section>
    </>
  )
}
