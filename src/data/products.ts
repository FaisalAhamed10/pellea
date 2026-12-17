export type Category = 'Cleansers' | 'Serums' | 'Moisturizers' | 'Sun care'
export type ConcernId = 'dryness' | 'dullness' | 'texture' | 'redness' | 'fine-lines'

export interface FormulaPart { name: string; pct: number; role: string; active?: boolean }
/** Prices are whole rupees, GST included. */
export interface Size { label: string; price: number; was?: number }
export interface Product {
  slug: string
  /** Image key: pack-, life- and tex- renders share it. */
  img: string
  name: string
  category: Category
  summary: string
  description: string
  strength: { value: string; unit: string; of: string }
  sizes: Size[]
  defaultSize: string
  tags: ('Bestseller' | 'Sale')[]
  concerns: ConcernId[]
  skin: string
  benefits: string[]
  keyIngredients: { name: string; note: string }[]
  formula: FormulaPart[]
  inci: string
  howTo: { when: string; steps: string[] }
  faqs: { q: string; a: string }[]
}

export const products: Product[] = [
  {
    slug: 'gentle-hydrating-cleanser',
    img: 'cleanser',
    name: 'Gentle Hydrating Cleanser',
    category: 'Cleansers',
    summary: 'A low-foam gel that lifts sunscreen and leaves skin comfortable.',
    description:
      'A quiet first step. Mild, sugar-derived cleansers take off the day, sunscreen included, while glycerin and oat keep the tight, squeaky feeling away. Fragrance-free, and kind enough to use twice a day.',
    strength: { value: '5', unit: '%', of: 'glycerin' },
    sizes: [{ label: '100 ml', price: 1690 }, { label: '200 ml', price: 2890 }],
    defaultSize: '200 ml',
    tags: ['Bestseller'],
    concerns: ['dryness', 'redness'],
    skin: 'All skin types, including dry and easily irritated',
    benefits: ['Removes sunscreen and light makeup in one wash', 'Leaves skin feeling soft, never tight', 'Rinses clean in hard or soft water'],
    keyIngredients: [
      { name: 'Glycerin, 5%', note: 'Draws water to the surface so skin stays comfortable after rinsing.' },
      { name: 'Coco-glucoside', note: 'A mild cleanser made from coconut and sugar.' },
      { name: 'Colloidal oat', note: 'Softens the wash and helps skin feel calm.' },
    ],
    formula: [
      { name: 'Water', pct: 76, role: 'Base' },
      { name: 'Sugar-derived cleansers', pct: 14, role: 'Lift oil and sunscreen' },
      { name: 'Glycerin', pct: 5, role: 'Holds water at the surface', active: true },
      { name: 'Colloidal oat', pct: 1, role: 'Softens and calms', active: true },
      { name: 'Thickener, pH adjuster, preservative', pct: 4, role: 'Keep it stable and safe' },
    ],
    inci: 'Aqua, Coco-Glucoside, Glycerin, Sodium Cocoyl Isethionate, Avena Sativa (Oat) Kernel Flour, Xanthan Gum, Panthenol, Citric Acid, Sodium Benzoate, Potassium Sorbate.',
    howTo: { when: 'Morning and evening', steps: ['Wet your face and hands with lukewarm water.', 'Massage in one to two pumps for about a minute.', 'Rinse well and pat dry with a clean towel.'] },
    faqs: [
      { q: 'Will it remove waterproof sunscreen?', a: 'For water-resistant formulas, cleanse twice. The first pass loosens the film and the second clears it.' },
      { q: 'Does it contain sulfates?', a: 'No. It uses coco-glucoside and sodium cocoyl isethionate, which are milder on skin.' },
    ],
  },
  {
    slug: 'vitamin-c-brightening-serum',
    img: 'vitc',
    name: 'Vitamin C Brightening Serum',
    category: 'Serums',
    summary: 'A stable vitamin C serum for a brighter, more even look.',
    description:
      'Fifteen percent vitamin C in its ethylated form, chosen because it stays stable in the bottle long after pure ascorbic acid would have turned. Ferulic acid backs it up. The texture is light and it won’t tint your fingertips.',
    strength: { value: '15', unit: '%', of: 'vitamin C' },
    sizes: [{ label: '15 ml', price: 3490 }, { label: '30 ml', price: 5990 }],
    defaultSize: '30 ml',
    tags: ['Bestseller'],
    concerns: ['dullness', 'fine-lines'],
    skin: 'Normal, combination and dull-looking skin',
    benefits: ['Helps skin look brighter and more even', 'Antioxidant support under your sunscreen', 'Absorbs in under a minute'],
    keyIngredients: [
      { name: 'Ethyl ascorbic acid, 15%', note: 'A stable form of vitamin C that helps improve the look of uneven tone.' },
      { name: 'Ferulic acid, 0.5%', note: 'A plant antioxidant that helps keep vitamin C working.' },
      { name: 'Sodium hyaluronate', note: 'Adds light hydration without weight.' },
    ],
    formula: [
      { name: 'Water', pct: 68, role: 'Base' },
      { name: 'Ethyl ascorbic acid', pct: 15, role: 'Brightens the look of skin', active: true },
      { name: 'Propanediol and glycerin', pct: 12, role: 'Carry actives, hold water' },
      { name: 'Ferulic acid', pct: 0.5, role: 'Antioxidant support', active: true },
      { name: 'Hyaluronate, pH adjuster, preservative', pct: 4.5, role: 'Hydrate and stabilise' },
    ],
    inci: 'Aqua, 3-O-Ethyl Ascorbic Acid, Propanediol, Glycerin, Ferulic Acid, Sodium Hyaluronate, Panthenol, Sodium Citrate, Citric Acid, Hydroxyethylcellulose, Phenoxyethanol, Ethylhexylglycerin.',
    howTo: { when: 'Morning, after cleansing', steps: ['Press four to five drops over dry face and neck.', 'Wait a minute for it to absorb.', 'Follow with moisturizer, then sunscreen.'] },
    faqs: [
      { q: 'Can I use it with niacinamide?', a: 'Yes. Most people find it easiest to use vitamin C in the morning and niacinamide in the evening.' },
      { q: 'Why does the bottle use amber glass?', a: 'Light breaks vitamin C down. Amber glass slows that, so the serum keeps its strength for longer.' },
      { q: 'How long does it last once opened?', a: 'Use it within six months of opening and keep it away from direct sun.' },
    ],
  },
  {
    slug: 'niacinamide-repair-serum',
    img: 'niac',
    name: 'Niacinamide Repair Serum',
    category: 'Serums',
    summary: 'A balancing serum for visible pores, shine and uneven texture.',
    description:
      'Ten percent niacinamide with zinc, in a milky base that sits easily under anything. It helps refine the look of pores and steady excess shine, and panthenol keeps it comfortable on skin that usually objects to serums.',
    strength: { value: '10', unit: '%', of: 'niacinamide' },
    sizes: [{ label: '15 ml', price: 1990, was: 2390 }, { label: '30 ml', price: 3290, was: 3990 }],
    defaultSize: '30 ml',
    tags: ['Sale'],
    concerns: ['texture', 'redness', 'dullness'],
    skin: 'Combination, oily and blemish-prone skin',
    benefits: ['Helps reduce the look of enlarged pores', 'Leaves a smooth, balanced finish', 'Layers well under moisturizer and makeup'],
    keyIngredients: [
      { name: 'Niacinamide, 10%', note: 'Vitamin B3. Helps refine the look of pores and supports the skin barrier.' },
      { name: 'Zinc PCA, 1%', note: 'Helps manage the look of shine through the day.' },
      { name: 'Panthenol, 2%', note: 'Provitamin B5, for comfort and softness.' },
    ],
    formula: [
      { name: 'Water', pct: 78, role: 'Base' },
      { name: 'Niacinamide', pct: 10, role: 'Refines the look of pores', active: true },
      { name: 'Panthenol', pct: 2, role: 'Comforts', active: true },
      { name: 'Zinc PCA', pct: 1, role: 'Balances shine', active: true },
      { name: 'Glycerin, thickener, preservative', pct: 9, role: 'Texture and stability' },
    ],
    inci: 'Aqua, Niacinamide, Glycerin, Pentylene Glycol, Panthenol, Zinc PCA, Sodium Hyaluronate, Xanthan Gum, Allantoin, Citric Acid, Phenoxyethanol, Ethylhexylglycerin.',
    howTo: { when: 'Evening, after cleansing', steps: ['Press four drops into slightly damp skin.', 'Start every other evening for the first two weeks.', 'Follow with a moisturizer or night cream.'] },
    faqs: [
      { q: 'Is 10% too strong for me?', a: 'Most skin tolerates it well. If yours is easily irritated, begin with two evenings a week and build up.' },
      { q: 'Can I use it in the morning?', a: 'Yes. It is stable in light. Finish with sunscreen as usual.' },
    ],
  },
  {
    slug: 'barrier-repair-moisturizer',
    img: 'barrier',
    name: 'Barrier Repair Moisturizer',
    category: 'Moisturizers',
    summary: 'A ceramide cream that replaces what dry skin runs short of.',
    description:
      'Healthy skin holds itself together with ceramides, cholesterol and fatty acids. This cream supplies all three in a ratio close to skin’s own. It is rich in the jar, sheer on the face, and made for weather, travel and overdone exfoliation.',
    strength: { value: '3', unit: '%', of: 'ceramide complex' },
    sizes: [{ label: '50 ml', price: 4890 }, { label: '100 ml', price: 7990 }],
    defaultSize: '50 ml',
    tags: ['Bestseller'],
    concerns: ['dryness', 'redness', 'fine-lines'],
    skin: 'Dry, normal and easily irritated skin',
    benefits: ['Supports the skin’s moisture barrier', 'Softens rough, flaky patches', 'Sits smoothly under sunscreen'],
    keyIngredients: [
      { name: 'Ceramide complex, 3%', note: 'Ceramides NP, AP and EOP, the lipids that help skin hold water.' },
      { name: 'Squalane, 6%', note: 'A light, skin-compatible oil made from sugarcane.' },
      { name: 'Cholesterol and fatty acids', note: 'Work with ceramides to support the barrier.' },
    ],
    formula: [
      { name: 'Water', pct: 66, role: 'Base' },
      { name: 'Emollients and emulsifiers', pct: 14, role: 'Creamy texture' },
      { name: 'Glycerin', pct: 8, role: 'Holds water at the surface' },
      { name: 'Squalane', pct: 6, role: 'Softens', active: true },
      { name: 'Ceramide complex', pct: 3, role: 'Supports the barrier', active: true },
      { name: 'Preservative and pH adjuster', pct: 3, role: 'Keep it stable and safe' },
    ],
    inci: 'Aqua, Glycerin, Squalane, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Panthenol, Carbomer, Sodium Lauroyl Lactylate, Phenoxyethanol, Ethylhexylglycerin.',
    howTo: { when: 'Morning and evening', steps: ['Warm a blueberry-sized amount between your fingers.', 'Press over face and neck while skin is still slightly damp.', 'In the morning, finish with sunscreen.'] },
    faqs: [
      { q: 'Is it too rich for combination skin?', a: 'Use half the amount and keep it to drier areas. The finish is satin, not greasy.' },
      { q: 'Can I use it with retinol?', a: 'Yes. Applying it before or after a retinol cream can make the first few weeks more comfortable.' },
    ],
  },
  {
    slug: 'daily-sunscreen-spf-50',
    img: 'spf',
    name: 'Daily Sunscreen SPF 50',
    category: 'Sun care',
    summary: 'Broad-spectrum protection with a sheer finish and no white cast.',
    description:
      'The step that protects all the others. High, broad-spectrum protection in a fluid cream that disappears into every skin tone and stays put under makeup. It is light enough that you will use the full amount, which is the amount that counts.',
    strength: { value: '50', unit: '', of: 'SPF, broad spectrum' },
    sizes: [{ label: '50 ml', price: 3490 }, { label: '100 ml', price: 5690 }],
    defaultSize: '50 ml',
    tags: [],
    concerns: ['fine-lines', 'dullness', 'redness'],
    skin: 'All skin types and tones',
    benefits: ['Helps protect against UVA and UVB', 'Sheer on all skin tones', 'Wears well under makeup'],
    keyIngredients: [
      { name: 'Modern UV filters', note: 'Four photostable filters that cover both UVA and UVB.' },
      { name: 'Vitamin E, 1%', note: 'An antioxidant that partners with sunscreen.' },
      { name: 'Glycerin', note: 'Keeps the film flexible and comfortable all day.' },
    ],
    formula: [
      { name: 'Water', pct: 54, role: 'Base' },
      { name: 'UV filters', pct: 21, role: 'Absorb UVA and UVB', active: true },
      { name: 'Light emollients', pct: 15, role: 'Spread evenly' },
      { name: 'Glycerin', pct: 5, role: 'Holds water at the surface' },
      { name: 'Vitamin E', pct: 1, role: 'Antioxidant', active: true },
      { name: 'Film former, preservative', pct: 4, role: 'Wear and stability' },
    ],
    inci: 'Aqua, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Dibutyl Adipate, Glycerin, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Phenylbenzimidazole Sulfonic Acid, Tocopherol, Silica, Acrylates Copolymer, Phenoxyethanol.',
    howTo: { when: 'Every morning, as the last step', steps: ['Apply two finger lengths to face and neck.', 'Let it set for a few minutes before makeup or going out.', 'Reapply every two hours outdoors, and after swimming or towelling.'] },
    faqs: [
      { q: 'Do I need it on cloudy days?', a: 'Yes. UVA passes through cloud and window glass, so daily use makes sense year-round.' },
      { q: 'Does it leave a white cast?', a: 'No. The filters are clear once spread, so it stays sheer on deeper skin tones.' },
      { q: 'Is sunscreen enough on its own?', a: 'No sunscreen blocks all UV. Pair it with shade, a hat and sensible timing.' },
    ],
  },
  {
    slug: 'overnight-renewal-cream',
    img: 'night',
    name: 'Overnight Renewal Cream',
    category: 'Moisturizers',
    summary: 'A slow-release retinol cream that smooths the look of fine lines.',
    description:
      'Retinol, wrapped in a lipid shell so it releases gradually through the night. The dose is set where results and comfort meet, then cushioned with peptides and shea. Skin looks smoother over weeks, not overnight, whatever the name suggests.',
    strength: { value: '0.3', unit: '%', of: 'encapsulated retinol' },
    sizes: [{ label: '15 ml', price: 2690 }, { label: '50 ml', price: 6990 }],
    defaultSize: '50 ml',
    tags: [],
    concerns: ['fine-lines', 'texture', 'dullness'],
    skin: 'Normal, dry and mature skin, including retinol beginners',
    benefits: ['Helps smooth the look of fine lines', 'Refines uneven texture over time', 'Cushioned to limit dryness'],
    keyIngredients: [
      { name: 'Encapsulated retinol, 0.3%', note: 'Vitamin A in a slow-release form that is gentler to start with.' },
      { name: 'Peptide blend, 2%', note: 'Helps skin look firmer and feel conditioned.' },
      { name: 'Shea butter', note: 'Cushions the formula and seals in water overnight.' },
    ],
    formula: [
      { name: 'Water', pct: 62, role: 'Base' },
      { name: 'Emollients and emulsifiers', pct: 18, role: 'Creamy texture' },
      { name: 'Shea butter', pct: 8, role: 'Seals in water' },
      { name: 'Glycerin', pct: 7, role: 'Holds water at the surface' },
      { name: 'Peptide blend', pct: 2, role: 'Conditions', active: true },
      { name: 'Encapsulated retinol', pct: 0.3, role: 'Smooths the look of lines', active: true },
      { name: 'Preservative and antioxidants', pct: 2.7, role: 'Keep it stable and safe' },
    ],
    inci: 'Aqua, Caprylic/Capric Triglyceride, Butyrospermum Parkii (Shea) Butter, Glycerin, Cetearyl Alcohol, Retinol, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Squalane, Lecithin, Tocopherol, Carbomer, Phenoxyethanol.',
    howTo: { when: 'Evening, as the last step', steps: ['Start with two evenings a week, then build up slowly.', 'Smooth a pea-sized amount over dry skin, avoiding the eyes.', 'Wear sunscreen every morning while you use it.'] },
    faqs: [
      { q: 'Can I use it while pregnant or breastfeeding?', a: 'We suggest avoiding retinol during that time. Please speak with your doctor about alternatives.' },
      { q: 'What if my skin feels dry at first?', a: 'Drop back to once a week and layer the Barrier Repair Moisturizer on top. Build up again when skin is comfortable.' },
    ],
  },
]

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)
export const byImg = (img: string) => products.find((p) => p.img === img)!
export const defaultSize = (p: Product) => p.sizes.find((s) => s.label === p.defaultSize) ?? p.sizes[0]

export const categories: Category[] = ['Cleansers', 'Serums', 'Moisturizers', 'Sun care']

export const concerns: { id: ConcernId; label: string; phrase: string; advice: string; picks: string[] }[] = [
  { id: 'dryness', label: 'Dryness', phrase: 'dry and tight', advice: 'Start with how you wash. Swap foam for a gentle gel, then put back the lipids that help skin hold on to water.', picks: ['cleanser', 'barrier'] },
  { id: 'dullness', label: 'Dullness', phrase: 'dull and uneven', advice: 'Vitamin C in the morning helps tone look brighter. Daily sunscreen helps keep new unevenness from building up.', picks: ['vitc', 'spf'] },
  { id: 'texture', label: 'Pores and texture', phrase: 'shiny and textured', advice: 'Niacinamide helps refine the look of pores. Add a low dose of retinol a few evenings a week for smoothness.', picks: ['niac', 'night'] },
  { id: 'redness', label: 'Easily irritated', phrase: 'easily irritated', advice: 'Do less for a month. A mild wash, one ceramide cream and nothing scented is a sensible place to begin.', picks: ['cleanser', 'barrier'] },
  { id: 'fine-lines', label: 'Fine lines', phrase: 'showing fine lines', advice: 'Retinol at night, sunscreen by day. Both have a long research record, and they work best as a pair.', picks: ['night', 'spf'] },
]
