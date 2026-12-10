import Page from './Page'
export default function AuthShell({ eyebrow = 'Account', title, children }) {
  return <Page><section className="mx-auto max-w-md px-5 py-16"><p className="eyebrow mb-3">{eyebrow}</p><h1 className="mb-8 text-4xl font-bold">{title}</h1>{children}</section></Page>
}
