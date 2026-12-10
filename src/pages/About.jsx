import Page from '../components/Page'
import { resolveImage } from '../lib/assets'
export default function About() {
  const photo = resolveImage({ slug: 'studio-portrait' }) // optional: src/assets/products/studio-portrait.jpg
  return (
    <Page>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-3">About</p>
          <h1 className="text-4xl font-bold sm:text-6xl">Every Knot Tells a Story.</h1>
          <p className="mt-5 text-lg text-plum/75">KnotStory is an independent handmade accessories brand making colorful, customizable keychains. This page is a placeholder — the full brand story will be written with the founder's own words and photos.</p>
        </div>
        {photo && <img src={photo} alt="KnotStory studio" className="aspect-[4/5] w-full rounded-t-full rounded-b-3xl object-cover" />}
      </section>
    </Page>
  )
}
