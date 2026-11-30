import useSWR from "swr"
import { entriesUrl, type Entries } from "./contentful"

const fetchJson = (url: string) => fetch(url).then((res) => res.json())

/** Entries for a query: starts with the build-time data, then refreshes from Contentful */
export const useEntries = <Fields>(
  query: string,
  initialData?: Entries<Fields>,
) => {
  const { data } = useSWR<Entries<Fields>>(entriesUrl(query), fetchJson, {
    fallbackData: initialData,
  })
  return data
}
