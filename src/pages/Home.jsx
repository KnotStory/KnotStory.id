import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ProductSlider from '../components/ProductSlider'
import { DesignPreview, itemById } from '../lib/studio'
import { heroSlides } from '../data/heroSlides'

const IMG = import.meta.env.BASE_URL + 'images/'
const words = ['Handmade', 'Colorful', 'Personalized', 'Knotted with care', 'One of a kind']
const steps = [['01', 'Choose your pieces', 'Beads, flowers, charms and ribbons.'], ['02', 'Arrange them', 'Drag, resize and rotate on the canvas.'], ['03', 'Add it to your cart', 'See the price as you design.']]
// A sample keychain built from real Studio PNG components.
const sample = [['c46', 150, 52, 0], ['c45', 150, 122, 0], ['c35', 150, 196, -4], ['c49', 112, 270, -8], ['c60', 192, 282, 4], ['c21', 150, 356, 0]]
  .map(([id, x, y, rot], n) => ({ uid: 's' + n, itemId: id, x, y, rot, scale: itemById(id).scale }))

// Photo frame: opens on scroll; the image drifts slowly inside it.
function Frame({ slide, className, pos = '70% 50%' }) {
  return (
    <div data-clip className={`relative overflow-hidden ${className}`}>
      <div data-parallax className="absolute inset-0">
        <img src={slide.img} srcSet={`${slide.img720} 720w, ${slide.img} 1278w`} sizes="(min-width: 1024px) 30vw, 90vw" width={slide.w} height={slide.h} alt={slide.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: pos }} />
      </div>
    </div>
  )
}
const Photo = ({ name, alt, className = '', w = 1536, h = 1024, sizes }) => (
  <img src={`${IMG}${name}.webp`} srcSet={`${IMG}${name}-800.webp 800w, ${IMG}${name}.webp 1536w`} sizes={sizes} width={w} height={h} alt={alt} loading="lazy" decoding="async" className={`aspect-[3/2] w-full object-cover ${className}`} />
)

export default function Home() {
  const [lav, ribbon, pearl, cherry] = heroSlides
  return (
    <Page>
      <Hero />

      <div className="marquee overflow-hidden border-y-2 border-plum bg-plum py-3 text-cream" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {words.map((w) => <span key={w} className="mx-8 flex items-center gap-16 font-display text-xl font-medium italic">{w}<span className="h-1.5 w-1.5 rounded-full bg-butter" /></span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4 lg:pt-12">
            <SectionHeading eyebrow="Featured collection" title="Pastel Pop">Soft lavender, blush and butter yellow, knotted into keychains that brighten any bag.</SectionHeading>
            <Link to="/shop" data-reveal className="btn btn-solid mt-8">Shop the collection <ArrowRight size={16} /></Link>
          </div>
          <figure className="lg:col-span-5">
            <Frame slide={lav} className="aspect-[4/5] rounded-[999px_999px_2rem_2rem]" />
            <figcaption className="mt-4 flex items-baseline justify-between"><span className="font-display text-xl font-bold">{lav.title}</span><span className="eyebrow">{lav.category}</span></figcaption>
          </figure>
          <div className="grid grid-cols-2 gap-5 lg:col-span-3 lg:grid-cols-1 lg:content-end">
            {[cherry, pearl].map((s) => (
              <figure key={s.id}><Frame slide={s} className="aspect-square rounded-3xl" /><figcaption className="mt-3 text-sm font-bold">{s.title}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-butter/40 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading eyebrow="Best sellers" title="Fresh off the knot" />
          <div data-reveal className="mt-4"><ProductSlider /></div>
        </div>
      </section>

      {/* Campaign: the photograph is text-free. All copy below is live HTML in its own column. */}
      <section className="my-24 lg:my-32" aria-labelledby="campaign-title">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-0">
          <div data-clip className="overflow-hidden lg:rounded-r-[4rem]">
            <Photo name="campaign/pastel-bunny-still-life" sizes="(min-width: 1024px) 64vw, 100vw" className="lg:max-h-[78vh]"
              alt="Pastel still life: a cream handbag carrying a lavender flower and pearl keychain, a plush bunny with a lavender bow, a glass vase of baby's breath and scattered pearls on lavender ribbon" />
          </div>
          <div data-stagger className="px-5 pb-2 sm:px-8 lg:pb-14 lg:pl-14 lg:pr-12 xl:pr-24">
            <p className="eyebrow">KNOTSTORY — A LITTLE WORLD OF YOUR OWN</p>
            <h2 id="campaign-title" className="mt-5 text-5xl font-bold leading-[1.02] sm:text-6xl">Every Knot Tells a Story.</h2>
            <p className="mt-5 max-w-xs text-lg text-plum/75">Little details, handmade with love.</p>
            <Link to="/shop" className="link-arrow mt-8">Explore the Collection <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-plum text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-6 md:grid-cols-2">
          <div data-clip className="mx-auto w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl bg-lavender p-6 pt-10">
            <DesignPreview items={sample} className="aspect-[300/420] w-full !rounded-t-[999px] !rounded-b-2xl" />
          </div>
          <div>
            <p data-reveal className="eyebrow mb-3 !text-cream/60">KnotStory Studio</p>
            <h2 data-reveal className="text-4xl font-bold leading-tight sm:text-5xl">Design it. We'll knot it.</h2>
            <ol data-stagger className="mt-8 space-y-5">
              {steps.map(([n, t, d]) => (
                <li key={n} className="flex gap-4 border-t border-cream/20 pt-4">
                  <span className="font-display text-2xl font-bold text-butter">{n}</span>
                  <span><span className="block text-lg font-bold">{t}</span><span className="text-cream/70">{d}</span></span>
                </li>
              ))}
            </ol>
            <Link data-reveal to="/custom-studio" className="btn mt-8 bg-butter text-plum hover:bg-blush">Open the Studio <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6" aria-labelledby="bts-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div data-clip className="overflow-hidden lg:rounded-tr-[5rem]">
            <Photo name="behind-the-scenes/charm-making-studio" sizes="(min-width: 1024px) 55vw, 100vw"
              alt="Hands tying a lavender gingham bow onto a pearl and flower charm on a desk with a bead tray, spools of thread and finished keychains" />
          </div>
          <div data-stagger>
            <p className="eyebrow">Behind the scenes</p>
            <h2 id="bts-title" className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">Made Slowly, Made with Love</h2>
            <p className="mt-5 max-w-sm text-lg text-plum/75">Every charm begins with a little imagination and becomes something uniquely yours.</p>
          </div>
        </div>
      </section>

      <section className="bg-lavender/20 py-24" aria-labelledby="pack-title">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div data-stagger className="lg:order-1">
            <p className="eyebrow">Packaging</p>
            <h2 id="pack-title" className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">Little Things, Thoughtfully Wrapped</h2>
            <p className="mt-5 max-w-sm text-lg text-plum/75">Every order is prepared with care, from the smallest detail to the final ribbon.</p>
          </div>
          <div data-clip className="overflow-hidden lg:order-2 lg:rounded-tl-[5rem]">
            <Photo name="packaging/gift-flatlay" sizes="(min-width: 1024px) 55vw, 100vw"
              alt="Lavender gift box tied with a gingham ribbon beside an open box with tissue paper and a flower keychain, an organza pouch, a thank-you card and stickers" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-6">
        <p className="eyebrow mb-4" data-reveal>Our story</p>
        <p data-reveal className="font-display text-2xl font-medium leading-snug sm:text-4xl">KnotStory began with a handful of cord and a love of color. Every piece is knotted slowly, by hand, so it carries a little story of its own.</p>
        <Link data-reveal to="/about" className="btn btn-line mt-8">Read our story</Link>
      </section>

      <section className="bg-blush/60 py-24 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <h2 data-reveal className="text-4xl font-bold leading-tight sm:text-6xl">Make a little something yours.</h2>
          <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn btn-solid">Explore Collection <ArrowRight size={16} /></Link>
            <Link to="/custom-studio" className="btn btn-line">Customize Yours</Link>
          </div>
        </div>
      </section>
    </Page>
  )
}
