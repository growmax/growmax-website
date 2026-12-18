import { Intro, Related } from '@/components/site/Shared'
export default function Missing() {
  return (
    <>
      <Intro
        kicker="404"
        title="That page"
        accent="is missing."
        lead="Try one of these paths or return to the Growmax homepage."
      />
      <Related paths={['/', '/blog', '/revenue-platform']} />
    </>
  )
}
