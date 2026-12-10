// Catalogue copy is draft. Photo for each product = src/assets/products/<slug>.jpg (see ASSETS.md).
const T = { blush: '#FBE0E5', sky: '#E3EEF3', butter: '#FCF1D3', lavender: '#E3D3EE' }
export const products = [
  { id: 'p1', slug: 'flower-garden', shape: 'flower', title: 'Flower Garden', name: 'Flower Garden Keychain', category: 'Flower & Heart', tone: 'blush', tint: T.blush,
    desc: 'Tiny hand-knotted blooms in blush and cream, strung on a soft cord that sits nicely on any bag.', alt: 'Flower Garden handmade keychain' },
  { id: 'p2', slug: 'pastel-ribbon', shape: 'bow', title: 'Pastel Ribbon', name: 'Pastel Ribbon Keychain', category: 'Ribbon', tone: 'sky', tint: T.sky,
    desc: 'Satin ribbon tied into a soft bow, in baby blue and butter yellow.', alt: 'Pastel Ribbon handmade keychain' },
  { id: 'p3', slug: 'pearl-garden', shape: 'pearl', title: 'Pearl Garden', name: 'Pearl Garden Keychain', category: 'Beaded', tone: 'butter', tint: T.butter,
    desc: 'Pearl and pastel beads threaded by hand, each strand a little different.', alt: 'Pearl Garden beaded keychain' },
  { id: 'p4', slug: 'cherry-blossom', shape: 'cherry', title: 'Cherry Blossom', name: 'Cherry Blossom Keychain', category: 'Flower & Heart', tone: 'lavender', tint: T.lavender,
    desc: 'Delicate blossom charms in lavender and pink, made to be carried every day.', alt: 'Cherry Blossom handmade keychain' },
  { id: 'p5', slug: 'rainbow-macrame', shape: 'cord', title: 'Rainbow Macramé', name: 'Rainbow Macramé Keychain', category: 'Macramé', tone: 'lavender', tint: T.lavender, desc: 'Colorful macramé knots.', alt: 'Rainbow macramé keychain' },
  { id: 'p6', slug: 'alphabet-letter-charm', shape: 'letter', title: 'Alphabet Charm', name: 'Alphabet Letter Charm', category: 'Alphabet', tone: 'butter', tint: T.butter, desc: 'Your initial, handmade.', alt: 'Alphabet letter charm keychain' },
]
