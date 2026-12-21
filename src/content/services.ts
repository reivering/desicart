import type { ServiceKey } from '../lib/forms.ts'

type Item = { title: string; text: string }
export type ServiceContent = {
  slug: string
  form: ServiceKey
  title: string
  heading: string
  intro: string
  summary: string
  groups: (Item & { anchor?: 'event' | 'stay'; items: Item[] })[]
  steps: Item[]
  faqs: Item[]
}

const customs = {
  title: 'Will there be extra charges when it arrives?',
  text: 'Shipping is quoted separately by weight and destination. Your country may also charge customs duty or import tax, which the recipient pays. We tell you what to expect before you confirm.',
}

/** First version of every service page. After the first start the team edits these in the admin panel. */
export const SERVICES: ServiceContent[] = [
  {
    slug: 'bridal-shopping',
    form: 'bridal',
    title: 'Bridal Shopping',
    heading: 'Your bridal wardrobe, sourced in Pakistan',
    intro: 'Tell us your dates, your budget and the look you want. We visit designers and markets for you, send you photos and prices, and manage the stitching until it is ready to ship.',
    summary: 'Lehengas, jewellery and every outfit for every function.',
    groups: [{
      title: 'What we arrange',
      text: 'One outfit or a full wardrobe. Designer, non-designer, or some of each.',
      items: [
        { title: 'Designer outfits', text: 'Formals and bridals from established Pakistani designers, ordered on your behalf.' },
        { title: 'Boutique and market finds', text: 'Pieces from local boutiques and bazaars when you want the look for less.' },
        { title: 'Made from your pictures', text: 'Send a reference photo and we coordinate fabric, colour, embroidery and stitching.' },
        { title: 'Jewellery and accessories', text: 'Sets, clutches, khussas, bangles and the matching pieces that finish each outfit.' },
        { title: 'Stitching and alterations', text: 'Measurements checked with you first, then alterations handled before anything ships.' },
        { title: 'Packing and delivery', text: 'Everything collected into one shipment and sent to your door abroad.' },
      ],
    }],
    steps: [
      { title: 'Send your brief', text: 'Wedding dates, budget, sizes and any pictures you have saved.' },
      { title: 'See the options', text: 'We share photos and prices from designers, boutiques and markets.' },
      { title: 'Approve and fit', text: 'We guide you through measuring, confirm fabric and colour, and send progress photos and videos.' },
      { title: 'Final check, then shipping', text: 'You see the finished outfit before it leaves Pakistan.' },
    ],
    faqs: [
      { title: 'How far ahead should I start?', text: 'As early as you can. Heavy bridal outfits take much longer than regular stitching, and the time depends on the designer and the work involved. Share your dates and we will tell you honestly what is possible.' },
      { title: 'How do you get the fit right without meeting me?', text: 'You get a measurement guide and go through it with us on WhatsApp. We confirm the numbers before cutting, and check them against the finished outfit before dispatch.' },
      { title: 'Do I have to buy designer?', text: 'No. Many brides mix one designer outfit with boutique or custom pieces. Your budget sets the plan.' },
      customs,
    ],
  },
  {
    slug: 'groom-shopping',
    form: 'groom',
    title: 'Groom Shopping',
    heading: 'Sherwanis and everything that goes with them',
    intro: 'From the baraat sherwani to the khussas, we source, tailor and check the whole outfit in Pakistan and ship it to you.',
    summary: 'Sherwanis, turbans, shawls and khussas, tailored to you.',
    groups: [{
      title: 'What we arrange',
      text: 'A single sherwani, or outfits for each function.',
      items: [
        { title: 'Sherwanis and formals', text: 'Designer and non-designer sherwanis, prince coats, waistcoats and kurtas.' },
        { title: 'Turbans, kullas and shawls', text: 'Matched to the sherwani, or to the bride’s outfit.' },
        { title: 'Khussas and footwear', text: 'Handmade pairs in your size, plain or embroidered.' },
        { title: 'Accessories', text: 'Brooches, malas, buttons and pocket squares.' },
        { title: 'Custom tailoring', text: 'Cut to your measurements, with fabric and embroidery you approve first.' },
        { title: 'Family and groomsmen', text: 'Coordinated outfits for fathers, brothers and friends.' },
      ],
    }],
    steps: [
      { title: 'Send your brief', text: 'Your dates, budget, height and usual size, with pictures of what you like.' },
      { title: 'See the options', text: 'We share photos and prices for the outfit and what goes with it.' },
      { title: 'Measure and tailor', text: 'We guide you through measuring and send progress photos.' },
      { title: 'Final check, then shipping', text: 'You see the full outfit together before it leaves.' },
    ],
    faqs: [
      { title: 'Can you match my outfit to the bride’s?', text: 'Yes. If the bride is shopping with us too, add their name to your request and we plan both wardrobes together. If not, send us a photo.' },
      { title: 'How long does a sherwani take?', text: 'It depends on the embroidery and the tailor. Share your date in the request and we will confirm a timeline before you pay.' },
      { title: 'What if the fit is slightly off?', text: 'We check the finished outfit against your approved measurements before dispatch. What happens after delivery depends on the issue, and the terms are written in your quote.' },
      customs,
    ],
  },
  {
    slug: 'personal-shopping',
    form: 'personal',
    title: 'Personal Shopping',
    heading: 'Your own shopper in Pakistan',
    intro: 'Ask for one exact product, or give us a budget and your taste. We go to the shops, send you what we find, and buy only what you approve.',
    summary: 'Pret, unstitched, shoes and bags from any shop or market.',
    groups: [{
      title: 'What we shop for',
      text: 'Everyday clothes, formal wear, and the things your size or city never stocks.',
      items: [
        { title: 'Designer and ready to wear', text: 'Current collections from Pakistani brands, including pieces that never ship abroad.' },
        { title: 'Unstitched and custom stitching', text: 'Lawn, khaddar and formals, stitched to your size. We aim for about 10 days on regular stitching.' },
        { title: 'Occasion wear', text: 'Outfits for Eid, dholkis, weddings and parties, including matching sets for the family.' },
        { title: 'Shoes, bags and jewellery', text: 'Khussas, clutches and jewellery to finish the outfit.' },
        { title: 'From your pictures', text: 'Send a screenshot. We look for the piece itself, or the closest match.' },
        { title: 'Boutiques and resellers', text: 'Bulk sourcing for shops abroad, with quantities, sizes and suppliers handled for you.' },
      ],
    }],
    steps: [
      { title: 'Tell us what you want', text: 'A link, a picture, or a budget and a description.' },
      { title: 'We go shopping', text: 'We check shops and markets and send you photos and prices.' },
      { title: 'You choose', text: 'Approve what you like. We buy it, stitch it if needed, and check the quality.' },
      { title: 'One parcel', text: 'Orders are packed together to keep your shipping cost down.' },
    ],
    faqs: [
      { title: 'Is there a minimum order?', text: 'No minimum is published. Shipping is charged by weight, so several pieces together usually make better sense than one.' },
      { title: 'How do I know the product will match the picture?', text: 'We send our own photos and videos of the actual item before it ships.' },
      { title: 'Can you buy in bulk for my shop?', text: 'Yes. Choose “Boutique or reseller, in bulk” on the form and tell us the quantities, sizes and price range.' },
      customs,
    ],
  },
  {
    slug: 'events-and-stay',
    form: 'event',
    title: 'Events & Stay in Pakistan',
    heading: 'Come for the wedding. We’ll handle the rest.',
    intro: 'Plan an event in Pakistan from wherever you live, arrange a stay without an event, or have us look after both.',
    summary: 'Celebrations and stays in Pakistan, arranged before you land.',
    groups: [
      {
        anchor: 'event',
        title: 'Event Planning',
        text: 'Weddings, mehndis, birthdays and private dinners in Pakistan.',
        items: [
          { title: 'Venues', text: 'Halls, gardens, farmhouses and homes, shortlisted for your city, date and guest list.' },
          { title: 'Décor and flowers', text: 'Stages, mehndi set-ups, lighting and flowers to match your theme.' },
          { title: 'Catering', text: 'Menus and tastings arranged with caterers in the city.' },
          { title: 'Photography and makeup', text: 'Photographers, videographers and makeup artists who suit your style and budget.' },
          { title: 'Outfits for the family', text: 'Shopping and stitching planned around the event dates.' },
          { title: 'Coordination on the day', text: 'One contact for every vendor, so your family can be guests.' },
        ],
      },
      {
        anchor: 'stay',
        title: 'Stay in Pakistan',
        text: 'Hotels, drivers and itineraries, with or without an event.',
        items: [
          { title: 'Hotels and private stays', text: 'Options that fit your budget, your group and the area you need to be in.' },
          { title: 'Airport transfers', text: 'Someone waiting for you when you land.' },
          { title: 'Car and driver', text: 'For a day, a week or the whole trip.' },
          { title: 'Itineraries and sightseeing', text: 'Old Lahore, the northern areas, food streets, or a quiet week with family.' },
          { title: 'Restaurants and reservations', text: 'Tables booked and dinners arranged.' },
          { title: 'Help on the ground', text: 'A local contact to call when plans change.' },
        ],
      },
    ],
    steps: [
      { title: 'Share your dates', text: 'The city, the number of guests and a rough budget.' },
      { title: 'Get a plan', text: 'We come back with venues, vendors or hotels and what each one costs.' },
      { title: 'Confirm the bookings', text: 'You approve each part. We coordinate with the providers.' },
      { title: 'Arrive', text: 'We stay in touch before, during and after.' },
    ],
    faqs: [
      { title: 'Can I book a stay without an event?', text: 'Yes. Choose “Stay in Pakistan” on the form. No event is needed.' },
      { title: 'Do I have to use your vendors?', text: 'No. We suggest vendors for your style and budget, and we can work with ones you have already chosen.' },
      { title: 'Which cities do you cover?', text: 'Karachi is where we work most. Other cities depend on the date and on which vendors are available, so tell us where and we will confirm.' },
      { title: 'Are you a travel agency?', text: 'No. We are a concierge. Hotels, transport and tours are provided by local operators, and we coordinate them for you.' },
    ],
  },
  {
    slug: 'send-a-gift',
    form: 'gift',
    title: 'Send a Gift',
    heading: 'Be there, even when you can’t be',
    intro: 'Send something to family in Pakistan, or have a gift chosen in Pakistan and delivered to another country. We source it, wrap it and send it.',
    summary: 'To family in Pakistan, or from Pakistan to anywhere.',
    groups: [{
      title: 'What we can send',
      text: 'Every gift is put together for the person receiving it.',
      items: [
        { title: 'Flowers, cakes and mithai', text: 'For birthdays, anniversaries and good news.' },
        { title: 'Personalised hampers', text: 'Baskets built around what they like, from chocolates to perfume.' },
        { title: 'Clothing and shawls', text: 'Chosen and wrapped by us, stitched if you have their size.' },
        { title: 'Wedding gifts', text: 'For the couple, or for the family on the day.' },
        { title: 'Eid gifts', text: 'Eidi, sweets and outfits for the whole house.' },
        { title: 'A note from you', text: 'Your message with the gift, and confirmation of delivery where available.' },
      ],
    }],
    steps: [
      { title: 'Tell us about them', text: 'The occasion, their city, the date and your budget.' },
      { title: 'See the idea', text: 'We suggest a gift and share the price.' },
      { title: 'We put it together', text: 'Sourced, wrapped and finished with your message.' },
      { title: 'Delivered', text: 'We let you know when it arrives.' },
    ],
    faqs: [
      { title: 'Can you deliver the same day?', text: 'Sometimes, but we never promise it for every city. It depends on where the recipient lives and what you are sending. Tell us the date and we will confirm.' },
      { title: 'Can I send a gift from Pakistan to another country?', text: 'Yes. Choose “From Pakistan to another country” on the form. Fresh food and flowers cannot travel, so we will suggest things that can.' },
      { title: 'Can you add a personal message?', text: 'Yes. Put the message in your request, in English or Urdu.' },
    ],
  },
  {
    slug: 'decor',
    form: 'decor',
    title: 'Décor',
    heading: 'Pakistani craft for homes and celebrations',
    intro: 'Mehndi backdrops, Eid tables, handmade rugs and the pieces you keep seeing in someone else’s house. Tell us the look and we will find it.',
    summary: 'Mehndi, birthdays, Eid, rugs and pieces for your home.',
    groups: [{
      title: 'What we source',
      text: 'For one evening, or for your living room.',
      items: [
        { title: 'Mehndi and mayun', text: 'Backdrops, marigolds, gaddas, cushions and trays in your colours.' },
        { title: 'Birthdays', text: 'Themes and table settings for children and grown-ups.' },
        { title: 'Eid and festive', text: 'Lanterns, bunting and table pieces for Ramadan and Eid.' },
        { title: 'Rugs and carpets', text: 'Handmade and machine-made, by size, colour and budget.' },
        { title: 'Home pieces', text: 'Cushions, wall hangings, woodwork, brass and textiles.' },
        { title: 'Made to order', text: 'Custom colours, sizes and names where the maker offers it.' },
      ],
    }],
    steps: [
      { title: 'Show us the look', text: 'Pictures, colours, sizes and the date you need it.' },
      { title: 'See what we find', text: 'Photos and prices from shops and makers.' },
      { title: 'Approve', text: 'We buy or commission the pieces and check them.' },
      { title: 'Packed and shipped', text: 'Or delivered to your venue in Pakistan.' },
    ],
    faqs: [
      { title: 'Can you ship large pieces like rugs?', text: 'Yes, though weight and size affect the cost. We quote the shipping before you decide.' },
      { title: 'Is there anything you won’t send?', text: 'We avoid glass and other fragile pieces, because they rarely survive the journey.' },
      { title: 'Can you decorate a venue in Pakistan?', text: 'Yes. Use the Event Planning form if you want us to set it up as well.' },
      customs,
    ],
  },
  {
    slug: 'yacht-experiences',
    form: 'yacht',
    title: 'Yacht & Private Experiences',
    heading: 'An evening on the water',
    intro: 'Private yachts for birthdays, proposals, family gatherings and photoshoots, with the food, flowers and photographer arranged for you.',
    summary: 'Private boats for birthdays, proposals and photoshoots.',
    groups: [{
      title: 'What we arrange',
      text: 'The boat, and everything that makes it an occasion.',
      items: [
        { title: 'Private celebrations', text: 'Birthdays, anniversaries and engagements with your own guest list.' },
        { title: 'Proposals', text: 'The timing, the flowers and the photographer, kept secret.' },
        { title: 'Family gatherings', text: 'A calm way to bring everyone together while you are visiting.' },
        { title: 'Photoshoots', text: 'Bridal, couple or brand shoots on deck.' },
        { title: 'Food and décor', text: 'Catering, cakes and styling to suit the occasion.' },
        { title: 'Getting there', text: 'Transport to and from the marina for your guests.' },
      ],
    }],
    steps: [
      { title: 'Tell us the occasion', text: 'Your date, number of guests and budget.' },
      { title: 'See the options', text: 'Boats that are available, with timings and prices.' },
      { title: 'Add the details', text: 'Food, décor, music and photography.' },
      { title: 'Step on board', text: 'We coordinate with the operator on the day.' },
    ],
    faqs: [
      { title: 'Where are the yachts?', text: 'It depends on your date and which operators are available. Tell us when you are visiting and we will confirm the location.' },
      { title: 'What if the weather is bad?', text: 'The operator decides whether it is safe to sail. Their rescheduling and refund terms are shared with you before you book.' },
      { title: 'How many guests can come?', text: 'Each boat has a legal limit. Tell us your number and we will only suggest boats that fit.' },
    ],
  },
]
