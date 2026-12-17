export const ingredients = [
  { value: '15', unit: '%', name: 'Vitamin C', latin: '3-O-ethyl ascorbic acid', note: 'A stable form that helps skin look brighter and more even.', img: 'tex-vitc', product: 'vitamin-c-brightening-serum' },
  { value: '10', unit: '%', name: 'Niacinamide', latin: 'Vitamin B3', note: 'Helps refine the look of pores and supports the barrier.', img: 'tex-niac', product: 'niacinamide-repair-serum' },
  { value: '5', unit: '%', name: 'Glycerin', latin: 'Plant-derived humectant', note: 'Draws water to the surface and keeps it there.', img: 'tex-cleanser', product: 'gentle-hydrating-cleanser' },
  { value: '3', unit: '%', name: 'Ceramides', latin: 'NP, AP and EOP', note: 'The lipids skin uses to hold itself together.', img: 'tex-barrier', product: 'barrier-repair-moisturizer' },
  { value: '0.3', unit: '%', name: 'Retinol', latin: 'Encapsulated vitamin A', note: 'Released slowly overnight to smooth the look of fine lines.', img: 'tex-night', product: 'overnight-renewal-cream' },
]

export const reviews = [
  { quote: 'I have bought serums for years without knowing what was in them. This one tells me on the front, and it is the first I have finished.', name: 'Amara O.', slug: 'vitamin-c-brightening-serum' },
  { quote: 'My cheeks used to feel tight after every shower. A month with the ceramide cream and I have stopped thinking about it.', name: 'Helena V.', slug: 'barrier-repair-moisturizer' },
  { quote: 'No cast on my skin, no pilling under makeup. I reapply because I actually like how it feels.', name: 'Priya S.', slug: 'daily-sunscreen-spf-50' },
  { quote: 'I was nervous about retinol. This was slow and calm, and by week ten my forehead looked smoother.', name: 'Marcus L.', slug: 'overnight-renewal-cream' },
]

export interface Collection { slug: string; name: string; blurb: string; img: string; items: string[] }
export const collections: Collection[] = [
  { slug: 'morning', name: 'The morning four', blurb: 'Wash, brighten, moisturize, protect. Around three minutes, in this order.', img: 'life-vitc', items: ['cleanser', 'vitc', 'barrier', 'spf'] },
  { slug: 'evening', name: 'The evening three', blurb: 'Take the day off, steady the skin, then let retinol work slowly overnight.', img: 'life-night', items: ['cleanser', 'niac', 'night'] },
  { slug: 'barrier', name: 'The barrier reset', blurb: 'For skin that has had too much of everything. Two products, four quiet weeks.', img: 'life-barrier', items: ['cleanser', 'barrier'] },
]

export interface Article { slug: string; title: string; excerpt: string; read: string; img: string; alt: string; body: { h?: string; p: string }[]; products: string[] }
export const articles: Article[] = [
  {
    slug: 'what-a-percentage-tells-you',
    title: 'What a percentage tells you, and what it doesn’t',
    excerpt: 'Why 10% can be plenty, 0.3% can be a lot, and higher is not another word for better.',
    read: '2 min read', img: 'photo-dropper', alt: 'A glass dropper held against a woman’s cheek',
    products: ['vitamin-c-brightening-serum', 'overnight-renewal-cream'],
    body: [
      { p: 'We print the strength of the main active on the front of every pack. It is the most useful number on a skincare label, and also the easiest to misread.' },
      { h: 'Each ingredient has its own scale', p: 'Niacinamide is commonly used between 2% and 10%. Retinol is used at a fraction of one percent. Comparing the two numbers directly is like comparing espresso with tea by volume.' },
      { h: 'More can mean less comfort', p: 'Past a certain point, extra strength tends to add irritation faster than it adds benefit. A serum you can use every day for six months will usually do more for you than one you abandon in week two.' },
      { h: 'The form matters as much as the dose', p: 'Vitamin C comes in several forms. Pure ascorbic acid is well studied but unstable once opened. Derivatives such as ethyl ascorbic acid trade a little of that research history for a longer life in the bottle.' },
      { h: 'How to use the number', p: 'If you are new to an active, start low and note how your skin responds over a few weeks. Change one thing at a time, so you know what made the difference.' },
    ],
  },
  {
    slug: 'the-order-of-things',
    title: 'The order of things: how to layer a routine',
    excerpt: 'Thin before thick, sunscreen last. The short version, and the reasons.',
    read: '2 min read', img: 'photo-towel', alt: 'A woman with a towel around her hair smoothing cream onto her cheek',
    products: ['gentle-hydrating-cleanser', 'niacinamide-repair-serum', 'barrier-repair-moisturizer'],
    body: [
      { p: 'Most routines go wrong in the order, not in the products. There are only three rules worth remembering.' },
      { h: 'Thin before thick', p: 'Water-light serums go on first, where they can reach the skin. Creams go on top, where they can slow water from escaping.' },
      { h: 'Give it a minute', p: 'Let each layer settle before the next. It helps stop products rolling up into little balls, which is what most people mean when they say two products don’t get along.' },
      { h: 'Sunscreen is always the last step', p: 'In the morning, nothing but makeup goes over sunscreen. Mixing it with moisturizer thins the film and can lower the protection you get.' },
      { h: 'Evening is simpler', p: 'Cleanse, one serum, one cream. If you use retinol, give it its own evenings at first and keep the rest of the routine plain.' },
    ],
  },
  {
    slug: 'two-fingers-every-morning',
    title: 'Two fingers, every morning',
    excerpt: 'Most of us wear less sunscreen than the label assumes. Here is an easy way to measure it.',
    read: '2 min read', img: 'photo-beach', alt: 'A woman in a pale knit, seen from behind on a hazy beach',
    products: ['daily-sunscreen-spf-50'],
    body: [
      { p: 'SPF is measured in a lab with a generous, even layer. At home, people tend to apply a good deal less, and protection falls with it.' },
      { h: 'The two-finger guide', p: 'Squeeze two lines of sunscreen along your index and middle fingers, from base to tip. That is a fair amount for your face and neck.' },
      { h: 'Put it on before you leave', p: 'Give it a few minutes to set before you step outside, and before makeup. Remember ears, hairline and the back of the neck.' },
      { h: 'Reapply when it counts', p: 'Outdoors, top up every two hours, and after swimming or towelling. If you sit by a bright window, treat it the same way.' },
      { h: 'It is one tool of several', p: 'Shade, a hat and avoiding the strongest midday sun all help. Sunscreen works best as part of that list, not instead of it.' },
    ],
  },
]
