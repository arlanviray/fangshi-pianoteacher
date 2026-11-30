"use client"

import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import type { Entries } from "../helpers/contentful"
import { queries } from "../helpers/contentful"
import type { TestimonialFields } from "../helpers/types"
import { useEntries } from "../helpers/useEntries"

type Props = { initialData: Entries<TestimonialFields>; fontPacifico: string }

export default function DataTestimonials({ initialData, fontPacifico }: Props) {
  const data = useEntries(queries.testimonials, initialData)
  if (!data) return null

  return (
    <Swiper
      modules={[Pagination]}
      spaceBetween={50}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoHeight={true}
    >
      {data.items.map((item) => (
        <SwiperSlide key={item.sys.id}>
          <div className="mx-auto max-w-3xl">
            <div className="quoteparagraph">
              {documentToReactComponents(item.fields.description)}
            </div>
            <p className={`${fontPacifico} mt-3 text-3xl text-primary`}>
              - {item.fields.name}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
