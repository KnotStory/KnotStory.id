// Hero / editorial photography (public/images/hero). These are campaign photos, NOT the catalog product photos.
const H = import.meta.env.BASE_URL + 'images/hero/'
const slide = (id, title, category, desc, tint, file, alt) =>
  ({ id, slug: file, title, category, desc, tint, img: `${H}${file}.webp`, img720: `${H}${file}-720.webp`, w: 1278, h: 1230, alt })
export const heroSlides = [
  slide('h1', 'Flower Garden', 'Crochet flowers', 'Lavender crochet flowers with pearl centers, finished with a soft satin ribbon.', '#E3D3EE', 'flower-garden',
    'Handmade keychain with lavender crochet flowers, pearls and a lavender satin ribbon, clipped to a cream scalloped cup'),
  slide('h2', 'Pastel Ribbon', 'Ribbon & heart', 'A crocheted heart tied with pink satin and pale blue ribbon, with tiny flowers and pearls.', '#E3EEF3', 'pastel-ribbon',
    'Handmade keychain with a pink crochet heart, pink satin bow, blue ribbon, blue crochet flowers and pearls'),
  slide('h3', 'Pearl Garden', 'Pearl & bow', 'A cream crochet flower, an organza bow and strands of pearls on a gold clasp.', '#FCF1D3', 'pearl-garden',
    'Handmade keychain with a cream crochet flower, cream organza bow, pearl strands and a gold clasp'),
  slide('h4', 'Cherry Blossom', 'Crochet cherries', 'Crocheted cherries and a pink gingham bow, with pearls and a little flower.', '#FBE0E5', 'cherry-blossom',
    'Handmade keychain with pink crochet cherries, a pink gingham bow, pearls and a small cream flower'),
]

// Same image files as the hero carousel, looked up by product slug (used by the Shop, product pages and cart).
export const heroPhotoFor = (slug) => heroSlides.find((h) => h.slug === slug)
