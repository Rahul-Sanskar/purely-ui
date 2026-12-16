import { Product, ReviewItem } from '../types';

export const ANNOUNCEMENTS = [
  'Made in India · Free Express Delivery above ₹499 across 19,000+ Pincodes',
  'Limited Offer: Buy Any 3 Essentials & Save Extra 10% · Use Code: PURE15',
  '100% Pure Unbleached Cotton · Engineered for Indian Summers · Rash-Free Guarantee',
];

export const HERO_SLIDES = [
  {
    id: 'slide-cotton',
    eyebrow: 'MADE IN INDIA · BUILT FOR INDIAN SKIN',
    title: 'Pure cotton comfort, crafted for Indian summers.',
    subtitle:
      'Ultra-thin sanitary pads made with 100% pure unbleached cotton, zero synthetic fragrances, and biodegradable disposal pouches — so your skin breathes effortlessly even in 40°C humidity.',
    ctaPrimary: 'Shop Period Care',
    ctaPrimaryCategory: 'period-care' as const,
    ctaSecondary: 'Build Your Cycle Box',
    ctaSecondaryHref: '#build-box',
    image: '/images/hero-pads.jpg',
    floatingBadge: {
      title: '100% Pure Cotton Top Sheet',
      sub: 'Zero plastic sweat · Gynecologist tested',
    },
    stats: [
      { value: '0%', label: 'Chlorine & Dyes' },
      { value: '5L+', label: 'Women Across India' },
      { value: '4.9★', label: '18,400+ Reviews' },
    ],
  },
  {
    id: 'slide-panties',
    eyebrow: 'OVERNIGHT CARE · 360° LEAK LOCK',
    title: 'Heavy-flow nights that feel like pure serenity.',
    subtitle:
      'Feather-soft high-waist cotton period panties designed for uninterrupted sleep and long Indian train or flight journeys — holding 5× a regular pad with zero side leaks.',
    ctaPrimary: 'Shop Period Panties',
    ctaPrimaryCategory: 'period-care' as const,
    ctaSecondary: 'Explore Combos',
    ctaSecondaryHref: '#combos',
    image: '/images/prod-panties.jpg',
    floatingBadge: {
      title: '12-Hour Overnight Lock',
      sub: 'Feels like seamless cotton underwear',
    },
    stats: [
      { value: '360°', label: 'Leak Protection' },
      { value: '12 Hr', label: 'Overnight Dryness' },
      { value: 'COD', label: '& UPI Available' },
    ],
  },
  {
    id: 'slide-intimate',
    eyebrow: 'CLEAN BOTANICALS · DERMATOLOGIST TESTED',
    title: 'Gentle intimate & body care, minus the harshness.',
    subtitle:
      'Pairing clean botanicals like Chamomile, Aloe & Rosewater with modern dermatology — from pH 3.5 foaming washes to bump-free 5-blade razor glides.',
    ctaPrimary: 'Explore Wellness',
    ctaPrimaryCategory: 'intimate-care' as const,
    ctaSecondary: 'Shop Value Kits',
    ctaSecondaryHref: '#combos',
    image: '/images/prod-combo.svg',
    floatingBadge: {
      title: 'Clean Botanicals + Science',
      sub: 'pH 3.5 balanced · Soap & paraben free',
    },
    stats: [
      { value: 'pH 3.5', label: 'Microbiome Safe' },
      { value: 'PETA', label: '100% Vegan' },
      { value: 'Save 30%', label: 'On Curated Kits' },
    ],
  },
];

export const CATEGORIES = [
  {
    id: 'period-care' as const,
    title: 'Cotton Pads',
    tagline: 'Rash-Free Pure Cotton',
    image: '/images/prod-pads.jpg',
    tint: 'bg-[#F8ECE5]',
  },
  {
    id: 'period-care' as const,
    title: 'Period Panties',
    tagline: '360° Overnight Lock',
    image: '/images/prod-panties.jpg',
    tint: 'bg-[#F7E8EA]',
  },
  {
    id: 'period-care' as const,
    title: 'Panty Liners',
    tagline: 'Humid-Day Freshness',
    image: '/images/prod-liners.jpg',
    tint: 'bg-[#F9EFE6]',
  },
  {
    id: 'hair-removal' as const,
    title: 'Body Razors',
    tagline: '5-Blade Aloe Glide',
    image: '/images/prod-razor.svg',
    tint: 'bg-[#F7EAE4]',
  },
  {
    id: 'intimate-care' as const,
    title: 'Intimate Care',
    tagline: 'Chamomile & Lactic pH',
    image: '/images/prod-intimate-wash.svg',
    tint: 'bg-[#F5E9EC]',
  },
  {
    id: 'combos' as const,
    title: 'Curated Kits',
    tagline: 'Save Up To 32%',
    image: '/images/prod-combo.svg',
    tint: 'bg-[#F8ECE6]',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'cotton-pads-xl',
    name: '100% Pure Cotton Ultra-Thin Pads',
    subtitle: 'Breathable cotton for humid Indian weather · Free disposal pouches',
    category: 'period-care',
    isBestseller: true,
    badge: 'Bestseller',
    badgeTone: 'rose',
    rating: 4.9,
    reviewCount: 2840,
    image: '/images/prod-pads.jpg',
    variants: [
      { id: '14-xl', label: '14 Pads (XL)', price: 249, mrp: 329 },
      { id: '14-xxl', label: '14 Pads (XXL)', price: 279, mrp: 369 },
      { id: '28-mix', label: '28 Pads (XL+XXL)', price: 479, mrp: 658 },
      { id: '42-value', label: '42 Pads (Value)', price: 669, mrp: 987 },
    ],
    concerns: ['rashes', 'heavy-flow'],
    highlights: [
      '100% unbleached pure cotton top sheet — zero synthetic plastic sweat',
      '0% chlorine, parabens, dyes & artificial fragrances',
      'Quad-lock core absorbs heavy flow in seconds for 8-hour dryness',
      'Biodegradable paper disposal pouch included with every pad',
    ],
    description:
      'Engineered specifically for warm Indian climates where plastic pads trap heat and cause painful rashes. Our feather-soft unbleached cotton lets delicate skin breathe all day.',
    ingredients:
      '100% Pure Unbleached Cotton Top Sheet, FSC Wood Pulp Core, Japanese Super-Absorbent Core, Air-Permeable Plant Back Sheet.',
    howToUse:
      'Peel the release strip, place cleanly inside underwear, and fold wings underneath. Change every 4–6 hours and wrap used pad in the included biodegradable pouch.',
  },
  {
    id: 'period-panties-high-waist',
    name: 'Comfort High-Waist Period Panties',
    subtitle: '360° leak-proof overnight protection · Feels like soft cotton',
    category: 'period-care',
    isBestseller: true,
    badge: 'Most Loved',
    badgeTone: 'plum',
    rating: 4.9,
    reviewCount: 1620,
    image: '/images/prod-panties.jpg',
    variants: [
      { id: 'sm-4', label: 'S–M (Pack of 4)', price: 379, mrp: 499 },
      { id: 'lxl-4', label: 'L–XL (Pack of 4)', price: 379, mrp: 499 },
      { id: 'xxl-4', label: 'XXL (Pack of 4)', price: 399, mrp: 525 },
      { id: 'sm-8', label: 'S–M (Pack of 8)', price: 699, mrp: 998 },
    ],
    concerns: ['heavy-flow', 'rashes'],
    highlights: [
      'Absorbs equivalent of 5 regular pads with zero side leaks',
      'Seamless high-waistband stays smooth under everyday outfits',
      'Ideal for heavy nights, postpartum recovery & long train or flight travel',
      'Dermatologically tested for sensitive skin',
    ],
    description:
      'Sleep in any position without a single stain worry. Designed like your favourite breathable cotton brief with a full front-to-back absorbent core.',
    ingredients:
      'Cotton-Soft Breathable Top Layer, Gentle Elasticated Waistband, Odor-Locking Pulp Core, Dual Leak-Guard Cuffs.',
    howToUse:
      'Wear just like regular underwear. After use, tear gently along the side seams, roll compactly, and dispose in a bin.',
  },
  {
    id: 'daily-panty-liners',
    name: 'Pure Cotton Everyday Panty Liners',
    subtitle: '155mm feather-thin daily liners · Discharge & commute freshness',
    category: 'period-care',
    isBestseller: true,
    badge: 'Rash-Free',
    badgeTone: 'sage',
    rating: 4.8,
    reviewCount: 1190,
    image: '/images/prod-liners.jpg',
    variants: [
      { id: '40-pack', label: 'Pack of 40', price: 189, mrp: 249 },
      { id: '80-pack', label: 'Pack of 80', price: 349, mrp: 498 },
      { id: '120-pack', label: 'Pack of 120', price: 489, mrp: 747 },
    ],
    concerns: ['freshness', 'rashes'],
    highlights: [
      '1mm ultra-thin breathable cotton — completely invisible under activewear',
      'Keeps daily sweat & discharge dry during humid Indian commutes',
      'Individually wrapped hygienic sachets for handbags & office',
      'Fragrance-free & gynecologist approved for daily comfort',
    ],
    description:
      'Stay fresh from morning workouts to evening commutes. Crafted with pure unbleached cotton for everyday discharge, spotting, or backup protection.',
    ingredients:
      '100% Pure Cotton Top Sheet, Micro-Ventilated Breathable Film, Skin-Safe Stay-Put Adhesive.',
    howToUse:
      'Peel off the pouch wrapper and press onto clean underwear. Replace every 4–5 hours for optimal freshness.',
  },
  {
    id: 'body-razor-5blade',
    name: '5-Blade Sensitive Skin Body Razor Kit',
    subtitle: 'Swedish steel blades · Aloe & Vitamin E soothing glide strip',
    category: 'hair-removal',
    isBestseller: true,
    badge: 'Save 25%',
    badgeTone: 'peach',
    rating: 4.9,
    reviewCount: 1945,
    image: '/images/prod-razor.svg',
    variants: [
      { id: 'starter', label: 'Handle + 2 Blades', price: 429, mrp: 575 },
      { id: 'value-4', label: 'Handle + 4 Blades', price: 599, mrp: 849 },
      { id: 'refills-4', label: '4 Refill Blades', price: 399, mrp: 549 },
    ],
    concerns: ['razor-bumps'],
    highlights: [
      '5 ultra-thin Swedish blades for a smooth single-stroke shave',
      'Aloe Vera, Vitamin E & Shea lubrication strip calms redness instantly',
      'Weighted anti-slip ergonomic handle with shower mount',
      'Pivoting flexible head glides safely over knees, ankles & underarms',
    ],
    description:
      'Say goodbye to strawberry legs and harsh razor burns. Designed for sensitive skin with a soothing moisture ribbon that hydrates as you glide.',
    ingredients:
      'Swedish Stainless Blades, Moisture Cushion (Aloe Barbadensis, Vitamin E, Shea Butter, Botanical Oils).',
    howToUse:
      'Wet skin with warm water, smooth on Hydrating Shaving Gel, and glide gently with light pressure. Rinse and air-dry.',
  },
  {
    id: 'foaming-intimate-wash',
    name: 'pH 3.5 Chamomile Foaming Intimate Wash',
    subtitle: 'Plant lactic acid & chamomile · Soap-free cloud foam',
    category: 'intimate-care',
    isBestseller: true,
    badge: 'Gynec Tested',
    badgeTone: 'sage',
    rating: 4.9,
    reviewCount: 980,
    image: '/images/prod-intimate-wash.svg',
    variants: [
      { id: '100ml', label: '100ml Pump', price: 319, mrp: 425 },
      { id: '200ml', label: '200ml Value', price: 549, mrp: 799 },
    ],
    concerns: ['freshness', 'rashes'],
    highlights: [
      'Maintains natural intimate flora at ideal pH 3.5–4.2',
      'Chamomile, tea tree & plant lactic acid soothe daily irritation',
      'Feather-light instant foam rinses clean without dryness',
      '0% SLS, parabens, soap & synthetic perfume',
    ],
    description:
      'Ordinary soaps upset delicate intimate pH, leading to dryness and odor in humid weather. Our gentle dermatologist-tested lactic foam restores calm, breathable freshness.',
    ingredients:
      'Purified Aqua, Plant Lactic Acid, Chamomile Flower Extract, Aloe Vera Juice, Tea Tree Distillate, Mild Coconut Glucosides.',
    howToUse:
      'Take 1–2 pumps of foam onto wet palm, cleanse external intimate skin gently during shower, and rinse cleanly with water.',
  },
  {
    id: 'shaving-aftershave-duo',
    name: 'Rosewater & Aloe Shave Care Duo',
    subtitle: 'Hydrating shave gel + cooling after-shave · Stops ingrown bumps',
    category: 'hair-removal',
    isBestseller: true,
    badge: 'New Launch',
    badgeTone: 'peach',
    rating: 4.8,
    reviewCount: 645,
    image: '/images/prod-shave-gel.svg',
    variants: [
      { id: 'duo-std', label: '100ml + 50ml Duo', price: 469, mrp: 649 },
      { id: 'duo-lg', label: '200ml + 100ml Jumbo', price: 749, mrp: 1099 },
    ],
    concerns: ['razor-bumps'],
    highlights: [
      'Clear cushion-glide shave gel lets you see every contour cleanly',
      'Natural rosewater & oat extract calm post-shave redness fast',
      '2% Niacinamide softens follicles to prevent ingrown hair',
      'Alcohol-free, sulfate-free & safe for sensitive bikini lines',
    ],
    description:
      'A soothing two-step shave routine. Translucent aloe gel cushions every blade stroke while cooling rosewater serum leaves skin velvety smooth.',
    ingredients:
      'Natural Rosewater, Aloe Vera Leaf Juice, Colloidal Oat, Centella Extract, 2% Niacinamide, Vegetable Glycerin.',
    howToUse:
      'Apply a thin coat of Shaving Gel on damp skin, shave gently, pat dry, and massage 2 pumps of Cooling After-Shave Serum.',
  },
  {
    id: 'underarm-rollon-wipes',
    name: '5% AHA Underarm Serum & Bamboo Wipes',
    subtitle: 'Lactic AHA + licorice root · 48-hr odor care & travel wipes',
    category: 'intimate-care',
    isBestseller: false,
    badge: 'Save 26%',
    badgeTone: 'rose',
    rating: 4.8,
    reviewCount: 730,
    image: '/images/prod-rollon.svg',
    variants: [
      { id: 'rollon-wipes', label: 'Roll-On + 30 Wipes', price: 349, mrp: 475 },
      { id: 'rollon-duo', label: '2× Roll-Ons (50ml)', price: 429, mrp: 598 },
    ],
    concerns: ['freshness', 'razor-bumps'],
    highlights: [
      'Neutralizes summer sweat odor naturally — 0% aluminum salts',
      '5% Lactic AHA + Licorice Root visibly evens underarm tone',
      'Includes 30 biodegradable pH-balanced bamboo wipes for travel',
      'Quick-dry serum leaves zero white marks on dark clothes',
    ],
    description:
      'Built for Indian summers and long workdays. Pairs our aluminum-free brightening AHA underarm roll-on with soothing pocket bamboo wipes.',
    ingredients:
      '5% Plant Lactic Acid, Licorice Root Extract, 2% Niacinamide, Witch Hazel, 100% Biodegradable Bamboo Viscose Wipes.',
    howToUse:
      'Roll onto clean, dry underarms after bathing. Keep biodegradable wipes in your handbag for instant freshness on the move.',
  },
  {
    id: 'complete-hygiene-kit',
    name: 'The Complete Self-Care Essentials Box',
    subtitle: 'Cotton Pads + Liners + 5-Blade Razor + Chamomile Intimate Wash',
    category: 'combos',
    isBestseller: true,
    badge: 'Save 32%',
    badgeTone: 'rose',
    rating: 5.0,
    reviewCount: 892,
    image: '/images/prod-combo.svg',
    variants: [
      { id: 'regular-kit', label: 'Standard Cycle Kit', price: 899, mrp: 1320 },
      { id: 'heavy-kit', label: 'Heavy Flow Kit', price: 999, mrp: 1490 },
    ],
    concerns: ['rashes', 'heavy-flow', 'freshness', 'razor-bumps'],
    highlights: [
      '4 full-sized bestsellers curated in a keepsake matte gift box',
      'Complete period care, daily pH freshness & smooth shave essentials',
      'Saves ₹421 instantly + Free Express Shipping across India',
      'Thoughtful monthly restock or travel care bundle',
    ],
    description:
      'Everything you need to switch to a 100% rash-free, toxin-free daily hygiene routine in one thoughtfully curated box.',
    ingredients:
      '100% Unbleached Cotton Pads & Liners, Chamomile Intimate Wash, Aloe & Vitamin E 5-Blade Razor.',
    howToUse:
      'Your complete month-long care set for period comfort, shower freshness, and gentle grooming.',
  },
  {
    id: 'overnight-heavy-combo',
    name: 'Heavy-Flow Peaceful Night Bundle',
    subtitle: '28 XXL Cotton Pads + 4 High-Waist Leak-Proof Period Panties',
    category: 'combos',
    isBestseller: false,
    badge: 'Best Value',
    badgeTone: 'plum',
    rating: 4.9,
    reviewCount: 615,
    image: '/images/prod-panties.jpg',
    variants: [
      { id: 'sm-combo', label: 'Size S–M Bundle', price: 749, mrp: 1099 },
      { id: 'lxl-combo', label: 'Size L–XL Bundle', price: 749, mrp: 1099 },
    ],
    concerns: ['heavy-flow', 'rashes'],
    highlights: [
      'Crafted specifically for heavy flow days 1–3 & deep restful sleep',
      '320mm extra-wide cotton pads + 360° high-waist period panties',
      'Saves ₹350 instantly with biodegradable disposal pouches',
    ],
    description:
      'Zero mid-night wake-ups or stained bedsheets. Combines our longest pure cotton XXL pads with ultra-absorbent high-waist panties.',
    ingredients:
      '100% Pure Unbleached Cotton Top Sheet, Breathable Leak-Guard Core, Soft Cotton-Stretch Briefs.',
    howToUse:
      'Use XXL pads during busy daytime hours and slip into high-waist period panties overnight.',
  },
  {
    id: 'smooth-shave-trio',
    name: 'Silky Glow Shave & Underarm Trio',
    subtitle: '5-Blade Razor + Rose & Aloe Shave Gel + 5% AHA Roll-On',
    category: 'combos',
    isBestseller: false,
    badge: 'Save 30%',
    badgeTone: 'peach',
    rating: 4.9,
    reviewCount: 512,
    image: '/images/prod-shave-gel.svg',
    variants: [
      { id: 'trio-std', label: 'Complete Trio', price: 799, mrp: 1149 },
      { id: 'trio-refills', label: 'Trio + 4 Extra Blades', price: 1099, mrp: 1599 },
    ],
    concerns: ['razor-bumps', 'freshness'],
    highlights: [
      '3-step dermatologist-tested routine for bump-free radiant skin',
      'Aloe 5-blade razor + Rose & Aloe gel + 5% AHA underarm roll-on',
      'Gentle enough for sensitive underarms, arms & bikini contours',
    ],
    description:
      'Upgrade your shower routine with gentle botanicals and precision blades that leave skin calm, even-toned, and velvety smooth.',
    ingredients:
      'Swedish Stainless Blades, Aloe Vera, Natural Rosewater, Licorice Root Extract, 5% Lactic AHA.',
    howToUse:
      'Prep with Rose Shave Gel, glide with 5-Blade Razor, rinse cool, and finish underarms with AHA Roll-On.',
  },
];

export const CONCERNS = [
  {
    id: 'rashes',
    title: 'Summer Rashes & Chafing',
    subtitle: 'Unbleached cotton top sheets that breathe effortlessly in humid weather.',
    tag: 'Most Popular',
    image: '/images/prod-pads.jpg',
    accent: 'bg-[#FAF0EA]',
  },
  {
    id: 'heavy-flow',
    title: 'Heavy Overnight Leaks',
    subtitle: '320mm XXL cotton pads & 360° period panties built for uninterrupted sleep.',
    tag: '12-Hr Lock',
    image: '/images/prod-panties.jpg',
    accent: 'bg-[#F8ECEE]',
  },
  {
    id: 'razor-bumps',
    title: 'Razor Burns & Ingrowns',
    subtitle: 'Aloe 5-blade glides paired with natural rosewater & oat soothing gels.',
    tag: 'Dermat Tested',
    image: '/images/prod-razor.svg',
    accent: 'bg-[#FBF1E9]',
  },
  {
    id: 'freshness',
    title: 'Daily pH & Odor Care',
    subtitle: 'pH 3.5 chamomile wash, pure cotton liners & 5% AHA underarm roll-on.',
    tag: 'Gynec Approved',
    image: '/images/prod-intimate-wash.svg',
    accent: 'bg-[#F5ECF0]',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Priya Menon',
    city: 'Kochi',
    verified: true,
    rating: 5,
    title: 'Zero rashes even in peak coastal humidity',
    body: 'Plastic pads used to feel suffocating in humid weather and gave me rashes by day 2. Purely cotton pads are unbelievably light, breathable, and genuinely rash-free.',
    productId: 'cotton-pads-xl',
    productName: '100% Pure Cotton Ultra-Thin Pads',
    concernTag: 'Humid Climate Care',
    date: '2 days ago',
  },
  {
    id: 'rev-2',
    author: 'Aditi Kulkarni',
    city: 'Pune',
    verified: true,
    rating: 5,
    title: 'Lifesaver for overnight train travel!',
    body: 'Wore the high-waist period panties on an overnight journey to Mumbai on day 1 — felt just like soft cotton underwear, zero leaks, and slept through peacefully.',
    productId: 'period-panties-high-waist',
    productName: 'Comfort High-Waist Period Panties',
    concernTag: 'Heavy Overnight Flow',
    date: '4 days ago',
  },
  {
    id: 'rev-3',
    author: 'Niharika Verma',
    city: 'Jaipur',
    verified: true,
    rating: 5,
    title: 'Finally an Indian brand with elevated minimal design',
    body: 'From the subtle pastel packaging I can keep openly on my vanity to the chamomile intimate wash and custom pad box — everything feels clean, gentle, and honest.',
    productId: 'foaming-intimate-wash',
    productName: 'pH 3.5 Chamomile Intimate Wash',
    concernTag: 'Sensitive Skin',
    date: '1 week ago',
  },
];

export const UPSELL_PRODUCT_IDS = [
  'daily-panty-liners',
  'foaming-intimate-wash',
  'underarm-rollon-wipes',
];

export const PRESS_LOGOS = [
  'VOGUE INDIA',
  'ELLE INDIA',
  'FEMINA',
  'GRAZIA INDIA',
  "HARPER'S BAZAAR",
];
