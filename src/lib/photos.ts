/** Stock photos shown until the team uploads their own. Sources are listed in README.md. */
export const PHOTOS = {
  'hero-bride': ['A bride in a peach embroidered outfit and gold jewellery, seated in an ornate armchair', '50% 25%'],
  'hero-groom': ['A groom in an ivory sherwani and maroon velvet shawl in front of a hanging carpet', '50% 20%'],
  bridal: ['A bride in a magenta lehenga embroidered in gold', '50% 20%'],
  'bridal-hands': ['Hennaed hands with gold bangles over an ivory bridal outfit', '50% 50%'],
  'bridal-red': ['A bride in a red lehenga and dupatta', '50% 20%'],
  'bridal-pastel': ['A bride in a pale embroidered outfit, seated in long grass', '50% 20%'],
  groom: ['A groom in an ivory sherwani with a maroon stole, standing among green leaves', '50% 25%'],
  'groom-turban': ['A groom in profile wearing an ivory turban with an embroidered band', '50% 40%'],
  'groom-khussa': ['Embroidered khussas beside a folded sherwani', '40% 50%'],
  personal: ['A woman in an indigo printed suit, seated among flowers', '50% 30%'],
  'personal-blue': ['A woman in a blue embroidered suit in a sunlit courtyard', '50% 30%'],
  'personal-mint': ['A woman in a pale green printed suit against a white arch', '50% 40%'],
  'personal-gold': ['A woman in a yellow block-printed suit holding out the dupatta', '50% 20%'],
  'personal-burgundy': ['A woman in a burgundy velvet suit with an embroidered net dupatta', '50% 20%'],
  'personal-dupatta': ['A woman in a rust printed suit with a gold dupatta spread wide', '50% 35%'],
  fabrics: ['Folded fabrics in many colours on wooden shop shelves', '50% 50%'],
  merchant: ['A fabric seller sitting among bright hanging textiles', '70% 40%'],
  tailor: ['A tailor marking a pattern on cloth', '50% 50%'],
  gift: ['Hands holding a dark green gift box tied with a cream ribbon', '55% 50%'],
  'gift-flowers': ['Pink and white flowers in a wicker basket', '50% 60%'],
  'gift-parcel': ['A parcel tied with white ribbon and small dried flowers', '50% 50%'],
  'gift-bouquet': ['Roses and lisianthus in a woven basket', '50% 40%'],
  events: ['A wedding stage under orange and yellow drapes', '50% 80%'],
  'events-table': ['A long table laid for a garden dinner', '50% 60%'],
  'events-dinner': ['An outdoor dinner table with pink and orange flowers at dusk', '50% 70%'],
  'decor-mehndi': ['A garden mehndi set-up with a marigold ring and blue chairs', '50% 50%'],
  'decor-marigold': ['A yellow mehndi backdrop topped with marigolds', '50% 65%'],
  'decor-rug': ['A handwoven rug in red, violet and cream', '50% 50%'],
  'decor-lantern': ['A pierced metal lantern on a wooden deck', '50% 70%'],
  stay: ['The red sandstone courtyard and white domes of the Badshahi Mosque in Lahore', '40% 40%'],
  'stay-lahore': ['The Badshahi Mosque in Lahore at sunset', '50% 60%'],
  'stay-room': ['A hotel bed with white linen and a cream headboard', '40% 50%'],
  yacht: ['A person relaxing on the bow of a yacht on turquoise water', '50% 60%'],
  'yacht-side': ['The teak side deck of a yacht near the coast', '50% 50%'],
  'yacht-deck': ['The open deck of a yacht with orange seating and blue sea', '50% 50%'],
} satisfies Record<string, [alt: string, position: string]>

export type PhotoName = keyof typeof PHOTOS

/** Main photo for each request form, used on the cards and in the homepage sentence. */
export const FORM_PHOTO = {
  bridal: 'bridal', groom: 'groom', personal: 'personal', gift: 'gift', decor: 'decor-rug',
  event: 'events', stay: 'stay', yacht: 'yacht', other: 'fabrics',
} satisfies Record<string, PhotoName>

/** The homepage sentence sits below the cards, so it shows different photos where it can. */
export const SENTENCE_PHOTO: Record<string, PhotoName> = { ...FORM_PHOTO, bridal: 'bridal-hands', groom: 'groom-turban', personal: 'personal-blue', event: 'events-dinner', gift: 'gift-bouquet', decor: 'decor-mehndi', yacht: 'yacht-side' }

export const HERO_PHOTO: Record<string, PhotoName> = {
  'bridal-shopping': 'hero-bride', 'groom-shopping': 'hero-groom', 'personal-shopping': 'personal-dupatta', 'send-a-gift': 'gift',
  decor: 'decor-mehndi', 'events-and-stay': 'events', 'yacht-experiences': 'yacht',
}

export const GALLERY: Record<string, PhotoName[]> = {
  'bridal-shopping': ['bridal-red', 'bridal-hands', 'bridal-pastel', 'bridal'],
  'groom-shopping': ['groom-turban', 'groom', 'groom-khussa', 'fabrics'],
  'personal-shopping': ['personal-blue', 'personal-burgundy', 'personal-gold', 'personal-mint'],
  'send-a-gift': ['gift-flowers', 'gift-parcel', 'gift-bouquet', 'personal-gold'],
  decor: ['decor-marigold', 'decor-rug', 'decor-lantern', 'gift-flowers'],
  'events-and-stay': ['events-dinner', 'stay-room', 'events-table', 'stay-lahore'],
  'yacht-experiences': ['yacht-deck', 'yacht-side', 'events-dinner', 'gift-bouquet'],
}
