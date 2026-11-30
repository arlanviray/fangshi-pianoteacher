type Props = { title: string; description: string }

// React hoists <title> and <meta> into <head>
export default function MetaData({ title, description }: Props) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Arlan Viray" />
    </>
  )
}
