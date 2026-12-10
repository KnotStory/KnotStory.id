import { Link } from 'react-router-dom'
import Page from './Page'
export default function ComingSoon({ eyebrow, title, phase, children }) {
  return (
    <Page>
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-5 py-20">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="text-4xl font-bold sm:text-6xl">{title}</h1>
        <p className="mt-5 text-lg text-plum/75">{children}</p>
        {phase && <p className="mt-6 inline-block rounded-full bg-butter px-4 py-1.5 text-xs font-bold">Placeholder page · planned for {phase}</p>}
        <Link to="/" className="btn btn-line mt-8">Back home</Link>
      </section>
    </Page>
  )
}
