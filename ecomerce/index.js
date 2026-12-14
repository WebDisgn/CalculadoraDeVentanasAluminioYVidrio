(() => {
  "use strict";

  const DATA = {
    brand: {
      name: "Archkiln",
      company: "Archkiln Studio",
      city: "Asheville, North Carolina",
      founded: 2019,
      email: "hello@archkiln.shop",
      site: "archkiln.shop",
      tagline: "Objects for the hour after sunset.",
      honesty: "Archkiln Studio makes small-batch stoneware, candles, linens, and paper goods in Asheville, North Carolina. Each piece is crafted in limited seasonal runs."
    },
    currency: { code: "USD", symbol: "$" },
    taxRate: 0.08,
    freeShippingThreshold: 12000,
    promoCodes: {
      KILN10: { type: "percent", value: 10, label: "10% off your order" }
    },
    shippingMethods: [
      { id: "standard", name: "Standard", detail: "4–6 business days", price: 600, freeOverThreshold: true, minDays: 4, maxDays: 6 },
      { id: "express", name: "Express", detail: "2 business days", price: 1400, freeOverThreshold: false, minDays: 2, maxDays: 2 },
      { id: "courier", name: "Next-day courier", detail: "Order by 2 pm ET", price: 2400, freeOverThreshold: false, minDays: 1, maxDays: 1 }
    ],
    categories: [
      { id: "ceramics", name: "Ceramics", tab: "#A7BB8B", tabText: "#1B2A1F", line: "Thrown, glazed, fired twice." },
      { id: "candles", name: "Candles", tab: "#3E5530", tabText: "#1B2A1F", line: "Poured slowly, burned slower." },
      { id: "textiles", name: "Textiles", tab: "#D3DB9E", tabText: "#1B2A1F", line: "Linen, cotton, and wool made to soften with use." },
      { id: "paper", name: "Paper", tab: "#6B4A2F", tabText: "#1B2A1F", line: "Pages for lists, letters and recipes." }
    ],
    moods: [
      { id: "slow-morning", label: "Slow mornings" },
      { id: "candlelight", label: "Candlelight" },
      { id: "table", label: "Table for two" },
      { id: "rainy-day", label: "Rainy days" },
      { id: "gifting", label: "Gifting" },
      { id: "under-40", label: "Under $40", computed: "price < 4000" }
    ],
    priceBands: [
      { id: "u40", label: "Under $40", min: 0, max: 3999 },
      { id: "40-80", label: "$40–$80", min: 4000, max: 7999 },
      { id: "80-150", label: "$80–$150", min: 8000, max: 14999 },
      { id: "150", label: "$150+", min: 15000, max: Infinity }
    ],
    tones: [
      { id: "moss", label: "Moss", hex: "#5E7046" },
      { id: "lichen", label: "Lichen", hex: "#B7BE95" },
      { id: "chalk", label: "Chalk", hex: "#E4E3D2" },
      { id: "forest", label: "Forest", hex: "#2E3B2F" },
      { id: "sage", label: "Sage", hex: "#A3B391" },
      { id: "olive", label: "Olive", hex: "#6E6B34" },
      { id: "flax", label: "Flax", hex: "#D2CBAE" },
      { id: "fern", label: "Fern", hex: "#4F6B3A" }
    ],
    copy: {
      heroMast: ["After", "sunset"],
      heroEyebrow: "Green-glaze run · 24 pieces",
      heroHeadline: "Small-batch goods for quiet evenings.",
      heroBody: "Stoneware, candles, linen and paper from our seven-person workshop in Asheville. We fire once a week and make each run in batches of forty or fewer.",
      heroPrimary: "Shop all 24 pieces",
      heroGhost: "Start with candles",
      heroFooter: "Studio pieces, made in small runs in Asheville →",
      featuredEyebrow: "This week in the studio",
      moodTitle: "What are you setting the room for?",
      moodSub: "Select a mood below to browse small-batch stoneware, candles, textiles, and paper from the workshop.",
      moodFooter: "Each mood is a shortcut into the shop.",
      noteParagraph: "We started with one second-hand kiln in a garage on Haywood Road. We still fire every ceramic piece ourselves, once a week, and keep our candle, linen, and paper runs just as small. That keeps batches honest. When something sells out, it returns in the next release. When a glaze fails, we tell you why.",
      noteContact: "Write to us at →",
      bestsellersTitle: "Most returned to",
      bestsellersSub: "The eight pieces people come back for, ranked by reorders this season.",
      statsTitle: "See how a slow kiln adds up.",
      statsFooter: "Read our studio care notes →",
      detailsTitle: "Let's set a slower table.",
      detailsSub: "Three materials, one kiln, no shortcuts.",
      vennTitle: "Material essentials",
      vennDefault: "Select or hover a circle to read about our materials.",
      vennCaptions: {
        clay: "Speckled stoneware from a North Carolina pit, fired to 1,240°C.",
        wax: "Soy and local beeswax, cotton wicks, no paraffin.",
        linen: "European flax, stonewashed, sewn in Asheville."
      },
      letterTitle: "Join our letter for evenings that move slower.",
      letterBody: "A note every other Thursday: what came out of the kiln, what's back in stock, nothing else. Twice a month.",
      letterSuccess: "You're on the list. Next letter goes out after Thursday's firing."
    },
    heroPhoto: {
      src: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/hero-studio.jpg",
      src688: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/hero-studio-688.jpg",
      width: 1376,
      height: 768,
      alt: "The Archkiln kiln room: rows of green-glazed stoneware drying on an ash-wood shelf against a sage limewash wall, beside an arched brick kiln door glowing softly."
    },
    shopPromises: [
      {
        icon: "promise-payment",
        title: "Private Checkout",
        body: "Every order travels over an encrypted connection, and payment details are never stored."
      },
      {
        icon: "promise-return",
        title: "Thirty-Day Returns",
        body: "Not quite right for your room? Send unused pieces back in their original box within 30 days."
      },
      {
        icon: "promise-dispatch",
        title: "Careful Dispatch",
        body: "Packed in recycled paper at our Asheville workshop and shipped free across the U.S. on orders over $120."
      },
      {
        icon: "promise-studio",
        title: "Direct Studio Help",
        body: "Questions on a glaze or firing run? Write to our seven-person workshop anytime."
      }
    ],
    founders: [
      {
        name: "Nadia Osei",
        role: "Co-founder · Head Potter",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/founder_nadia_osei_1794795749410.jpg",
        alt: "Nadia Osei throwing a stoneware vessel on a pottery wheel in a sunlit studio.",
        story: "Trained in production stoneware in Seagrove, North Carolina, Nadia moved to Asheville in 2018 with two wheels and a notebook of iron-ash glaze tests. When she spotted a second-hand electric kiln listed from a closing school on Haywood Road, she convinced Callum and Sora to split the rent on a single-bay garage—before later building out our current brick kiln room. She throws every mug, bowl, and teapot form by hand and oversees our weekly Thursday firings."
      },
      {
        name: "Callum MacLeod",
        role: "Co-founder · Candle Maker",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/founder_callum_macleod_1794795750132.jpg",
        alt: "Callum MacLeod standing on a timber workshop porch in the Blue Ridge mountains holding a beeswax taper.",
        story: "Raised in a small beekeeping valley in western Vermont, Callum spent a decade working alongside mountain apiaries and botanical distillers before settling in the Blue Ridge foothills. At Archkiln, he blends filtered local beeswax and soy wax with fig leaf, cedarwood, and green resin—pouring small batches into Nadia's stoneware vessels and dipping cotton-wick tapers calibrated to burn slowly after sunset."
      },
      {
        name: "Sora Takahashi",
        role: "Co-founder · Linen & Paper",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/founder_sora_takahashi_1794795750856.jpg",
        alt: "Sora Takahashi in the studio beside folded stonewashed linen and pressed cotton paper stacks.",
        story: "Originally from Kyoto, Japan, where she apprenticed in botanical dye baths and stitched bookbinding, Sora brings quiet tactile order to our table linens and stationery. She sources stonewashed European flax for napkins and throws, mixes plant-based inks for our pressed cotton paper runs, and keeps our seven-person workshop calibrated around seasonal firings rather than constant restocks."
      }
    ],
    aboutPillars: [
      {
        num: "I.",
        text: "Complimentary standard shipping on all studio orders over $120",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/paper-letter-cards.png",
        alt: "Pressed cotton letter cards tied with natural twine on warm stone."
      },
      {
        num: "II.",
        text: "Every piece is wrapped by hand in 100% recycled kraft paper",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/ceramic-bud-vases.png",
        alt: "Three green-glazed stoneware bud vases arranged in warm afternoon light."
      },
      {
        num: "III.",
        text: "Founded in Asheville and fired once a week in our workshop",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/hero-studio.jpg",
        alt: "Rows of glazed stoneware drying beside the arched brick kiln door."
      },
      {
        num: "IV.",
        text: "Committed to North Carolina clay, local beeswax, and European flax",
        image: "https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/candle-tapers.png",
        alt: "Hand-dipped sage and natural beeswax taper candles resting on stoneware."
      }
    ],
    products: [
      {
        id: "kh-01", name: "Bracken Stoneware Mug", category: "ceramics", price: 3200, compareAt: null, axis: "Glaze",
        variants: [
          { key: "ember", label: "Moss", tone: "moss", price: 3200, stock: 12 },
          { key: "sand", label: "Lichen", tone: "lichen", price: 3200, stock: 18 },
          { key: "charcoal", label: "Forest", tone: "forest", price: 3200, stock: 0 }
        ],
        photoVariant: "ember", rating: 4.8, reviews: 212, isNew: false, featured: 1, moods: ["slow-morning"],
        description: "A wide, low mug thrown in speckled stoneware and dipped halfway, so your hand meets bare clay. Holds 300 ml: a proper cup, not a bucket.",
        details: ["Speckled stoneware, food-safe glaze", "9 cm tall, 8.5 cm wide, 300 ml", "Dishwasher and microwave safe"],
        image: "ceramic-dune-mug.png",
        alt: "Speckled stoneware mug dipped halfway in glossy moss-green glaze, standing on a pale stone plinth against a sage plaster wall."
      },
      {
        id: "kh-02", name: "Hearth Pour-Over Set", category: "ceramics", price: 7800, compareAt: null, axis: "Glaze",
        variants: [
          { key: "ember", label: "Moss", tone: "moss", price: 7800, stock: 9 },
          { key: "cream", label: "Chalk", tone: "chalk", price: 7800, stock: 6 }
        ],
        photoVariant: "ember", rating: 4.9, reviews: 87, isNew: false, featured: 6, moods: ["slow-morning", "gifting"],
        description: "A ribbed dripper that sits on a matching carafe. Makes two cups slowly and takes standard #2 paper filters.",
        details: ["Stoneware dripper and 600 ml carafe", "19 cm tall when stacked", "Hand wash; the carafe is not for the stovetop"],
        image: "ceramic-pourover-set.png",
        alt: "Ribbed moss-green ceramic pour-over dripper resting on a rounded matching carafe."
      },
      {
        id: "kh-03", name: "Low Tide Serving Bowl", category: "ceramics", price: 6400, compareAt: null, axis: "Size",
        variants: [
          { key: "medium", label: "Medium, 24 cm", tone: null, price: 6400, stock: 14 },
          { key: "large", label: "Large, 30 cm", tone: null, price: 8400, stock: 4 }
        ],
        photoVariant: "large", rating: 4.7, reviews: 64, isNew: false, featured: 9, moods: ["table", "gifting"],
        description: "A shallow bowl for salads, fruit or a pile of limes. The glaze pools darker in the centre, so no two are alike.",
        details: ["Stoneware, glazed inside, raw speckled outside", "Medium 24 cm or Large 30 cm across, 7 cm deep", "Dishwasher safe"],
        image: "ceramic-serving-bowl.png",
        alt: "Wide shallow stoneware bowl with glaze blending from pale lichen at the rim to deep moss green in the centre."
      },
      {
        id: "kh-04", name: "Fern Bud Vase Trio", category: "ceramics", price: 4600, compareAt: null, axis: "Set",
        variants: [
          { key: "set-of-3", label: "Set of 3", tone: "moss", price: 4600, stock: 22 }
        ],
        photoVariant: "set-of-3", rating: 4.6, reviews: 51, isNew: true, featured: 11, moods: ["gifting"],
        description: "Three small vases at three heights, for one stem each. Group them in a row or scatter them down a table.",
        details: ["Stoneware in lichen, sage and moss glazes", "8, 11 and 14 cm tall", "Watertight; hand wash"],
        image: "ceramic-bud-vases.png",
        alt: "Three small stoneware bud vases in lichen, sage and moss green, the tallest holding a single fern frond."
      },
      {
        id: "kh-05", name: "Understory Dinner Plates, Set of 2", category: "ceramics", price: 5800, compareAt: 6800, axis: "Glaze",
        variants: [
          { key: "sand", label: "Lichen", tone: "lichen", price: 5800, stock: 20 },
          { key: "ember", label: "Moss", tone: "moss", price: 5800, stock: 16 }
        ],
        photoVariant: "ember", rating: 4.7, reviews: 133, isNew: false, featured: 7, moods: ["table"],
        description: "Everyday plates with a soft, uneven rim and a weight that feels settled in the hand. Sold as a pair.",
        details: ["Stoneware, food-safe glaze", "27 cm across", "Dishwasher and microwave safe"],
        image: "ceramic-dinner-plates.png",
        alt: "Two stoneware dinner plates, one matte lichen standing upright and one glossy moss green lying flat."
      },
      {
        id: "kh-06", name: "Ripple Teapot", category: "ceramics", price: 9600, compareAt: null, axis: "Glaze",
        variants: [
          { key: "cream", label: "Chalk", tone: "chalk", price: 9600, stock: 7 },
          { key: "ember", label: "Moss", tone: "moss", price: 9600, stock: 3 }
        ],
        photoVariant: "cream", rating: 4.9, reviews: 41, isNew: false, featured: 4, moods: ["slow-morning", "rainy-day", "gifting"],
        description: "A round teapot with throwing ripples you can feel, and a cane handle that stays cool. Pours without dripping, which took us eleven tries.",
        details: ["Stoneware with a stainless steel infuser, woven cane handle", "900 ml, about four cups", "Hand wash"],
        image: "ceramic-ripple-teapot.png",
        alt: "Round chalk-white stoneware teapot with horizontal ripples breaking to pale sage at the ridges and a curved woven cane handle."
      },
      {
        id: "kh-07", name: "Kiln Arc Table Lamp", category: "ceramics", price: 18900, compareAt: null, axis: "Base",
        variants: [
          { key: "ember", label: "Moss", tone: "moss", price: 18900, stock: 5 },
          { key: "sand", label: "Lichen", tone: "lichen", price: 18900, stock: 8 }
        ],
        photoVariant: "ember", rating: 4.8, reviews: 29, isNew: true, featured: 10, moods: ["rainy-day"],
        description: "A thrown stoneware arch under a natural linen shade. It gives the soft, low light you want after dinner.",
        details: ["Stoneware base, linen drum shade, 2 m fabric cord", "46 cm tall, shade 30 cm across", "E26 bulb, max 40 W, not included"],
        image: "ceramic-arc-lamp.png",
        alt: "Table lamp with an arched moss-green ceramic base and a glowing flax linen drum shade."
      },
      {
        id: "kh-08", name: "Ash-Lid Salt Cellar", category: "ceramics", price: 2800, compareAt: null, axis: "Set",
        variants: [
          { key: "one-size", label: "One size", tone: "lichen", price: 2800, stock: 30 }
        ],
        photoVariant: "one-size", rating: 4.5, reviews: 76, isNew: false, featured: 18, moods: ["table", "gifting"],
        description: "A small salt cellar with an ash-wood lid that keeps the damp out. Lives next to the stove.",
        details: ["Stoneware with oiled ash lid", "8 cm across, 6 cm tall", "Wipe the lid; hand wash the base"],
        image: "ceramic-saltcellar.png",
        alt: "Small speckled stoneware salt cellar with a moss-green rim and a pale ash-wood lid leaning beside it."
      },
      {
        id: "kh-09", name: "Fig Leaf Candle", category: "candles", price: 3800, compareAt: null, axis: "Size",
        variants: [
          { key: "220g", label: "220 g", tone: "moss", price: 3800, stock: 40 },
          { key: "440g", label: "440 g", tone: "moss", price: 6200, stock: 15 }
        ],
        photoVariant: "220g", rating: 4.9, reviews: 318, isNew: false, featured: 2, moods: ["candlelight", "gifting"],
        description: "Fig leaf, vetiver and a little cedar, poured into a stoneware tumbler you will keep long after the wax is gone.",
        details: ["Soy and beeswax blend, cotton wick", "220 g burns about 50 hours; 440 g about 95 hours", "Trim the wick to 5 mm before each burn"],
        image: "candle-golden-hour.png",
        alt: "Lit candle in a squat glossy moss-green stoneware tumbler with a green fig leaf beside it."
      },
      {
        id: "kh-10", name: "Ash & Juniper Candle", category: "candles", price: 3800, compareAt: null, axis: "Size",
        variants: [
          { key: "220g", label: "220 g", tone: "forest", price: 3800, stock: 25 },
          { key: "440g", label: "440 g", tone: "forest", price: 6200, stock: 2 }
        ],
        photoVariant: "220g", rating: 4.7, reviews: 144, isNew: false, featured: 8, moods: ["candlelight", "rainy-day"],
        description: "Woodsmoke, juniper berry and black tea. For the afternoon when it gets dark at four.",
        details: ["Soy and beeswax blend, cotton wick, forest-green stoneware vessel", "220 g burns about 50 hours; 440 g about 95 hours", "Keep away from drafts"],
        image: "candle-ash-orange.png",
        alt: "Lit candle in a matte forest-green stoneware tumbler with a sprig of juniper beside it."
      },
      {
        id: "kh-11", name: "Three-Wick Hearth Candle", category: "candles", price: 7200, compareAt: null, axis: "Set",
        variants: [
          { key: "900g", label: "900 g", tone: "moss", price: 7200, stock: 11 }
        ],
        photoVariant: "900g", rating: 4.8, reviews: 58, isNew: false, featured: 12, moods: ["candlelight", "table"],
        description: "A wide bowl with three wicks that melts evenly across the whole surface. Unscented, for the dinner table.",
        details: ["Unscented soy wax in a stoneware bowl", "900 g, 18 cm across, burns about 60 hours", "Burn all three wicks together for 2 hours the first time"],
        image: "candle-three-wick.png",
        alt: "Wide moss-glazed stoneware bowl candle with three lit wicks."
      },
      {
        id: "kh-12", name: "Beeswax Tapers, Set of 6", category: "candles", price: 2400, compareAt: null, axis: "Colour",
        variants: [
          { key: "terracotta", label: "Fern", tone: "fern", price: 2400, stock: 35 },
          { key: "cream", label: "Chalk", tone: "chalk", price: 2400, stock: 40 },
          { key: "peach", label: "Sage", tone: "sage", price: 2400, stock: 18 }
        ],
        photoVariant: "terracotta", photoShowsAll: true, rating: 4.6, reviews: 201, isNew: false, featured: 5, moods: ["candlelight", "table"],
        description: "Pure beeswax tapers, hand-dipped and dripless when kept out of a draft. Six to a box.",
        details: ["100% beeswax, plant-dyed, cotton wick", "25 cm tall, 2.2 cm base, about 8 hours each", "Fits standard taper holders"],
        image: "candle-tapers.png",
        alt: "Six slender beeswax taper candles in fern green, chalk and sage laid in a fan."
      },
      {
        id: "kh-13", name: "Brass Snuffer & Trimmer", category: "candles", price: 3400, compareAt: 4200, axis: "Set",
        variants: [
          { key: "pair", label: "Pair", tone: null, price: 3400, stock: 19 }
        ],
        photoVariant: "pair", rating: 4.5, reviews: 38, isNew: false, featured: 19, moods: ["candlelight", "gifting"],
        description: "A snuffer so the room does not fill with smoke, and a trimmer so the next burn starts clean.",
        details: ["Solid brushed brass", "Snuffer 24 cm, trimmer 17 cm", "Polish with a soft dry cloth"],
        image: "candle-snuffer-set.png",
        alt: "Brushed brass candle snuffer and curved wick trimmer resting on folded sage linen."
      },
      {
        id: "kh-14", name: "Ring Candle Holder", category: "candles", price: 4200, compareAt: null, axis: "Glaze",
        variants: [
          { key: "sand", label: "Lichen", tone: "lichen", price: 4200, stock: 12 },
          { key: "charcoal", label: "Forest", tone: "forest", price: 4200, stock: 9 }
        ],
        photoVariant: "sand", rating: 4.7, reviews: 47, isNew: true, featured: 14, moods: ["candlelight", "table"],
        description: "A low stoneware ring that catches the drips. Holds one standard taper.",
        details: ["Stoneware, matte glaze", "12 cm across, socket fits 2.2 cm tapers", "Freeze for 10 minutes to pop out old wax"],
        image: "candle-holder-ring.png",
        alt: "Ring-shaped speckled lichen stoneware candle holder holding one lit chalk taper."
      },
      {
        id: "kh-15", name: "Washed Linen Throw", category: "textiles", price: 14800, compareAt: null, axis: "Colour",
        variants: [
          { key: "rust", label: "Olive", tone: "olive", price: 14800, stock: 6 },
          { key: "oat", label: "Flax", tone: "flax", price: 14800, stock: 13 },
          { key: "peach", label: "Sage", tone: "sage", price: 14800, stock: 10 }
        ],
        photoVariant: "rust", rating: 4.9, reviews: 96, isNew: false, featured: 3, moods: ["rainy-day", "gifting"],
        description: "Heavy stonewashed linen with a hand-knotted fringe. Soft from the first day and softer every year.",
        details: ["100% European flax linen", "130 × 180 cm", "Machine wash cold, tumble dry low"],
        image: "textile-linen-throw.png",
        alt: "Folded olive linen throw blanket with fringed edges and soft creases."
      },
      {
        id: "kh-16", name: "Gauze Table Runner", category: "textiles", price: 5600, compareAt: null, axis: "Size",
        variants: [
          { key: "180cm", label: "180 cm", tone: "sage", price: 5600, stock: 17 },
          { key: "240cm", label: "240 cm", tone: "sage", price: 6800, stock: 9 }
        ],
        photoVariant: "180cm", rating: 4.6, reviews: 34, isNew: false, featured: 16, moods: ["table"],
        description: "A sheer cotton gauze runner in sage that lets the table show through. Looks best slightly creased.",
        details: ["100% cotton gauze", "35 cm wide; 180 or 240 cm long", "Machine wash cold; do not iron"],
        image: "textile-table-runner.png",
        alt: "Translucent sage-green gauze table runner falling in soft folds over a stone plinth."
      },
      {
        id: "kh-17", name: "Linen Napkins, Set of 4", category: "textiles", price: 4400, compareAt: null, axis: "Colour",
        variants: [
          { key: "rust", label: "Olive", tone: "olive", price: 4400, stock: 21 },
          { key: "oat", label: "Flax", tone: "flax", price: 4400, stock: 24 },
          { key: "peach", label: "Sage", tone: "sage", price: 4400, stock: 0 }
        ],
        photoVariant: "rust", rating: 4.8, reviews: 152, isNew: false, featured: 13, moods: ["table", "gifting"],
        description: "Four generous linen napkins in a stonewashed finish. They do not need ironing, and we would rather you did not.",
        details: ["100% linen", "45 × 45 cm each", "Machine wash warm"],
        image: "textile-napkins.png",
        alt: "Four olive linen napkins stacked in a staircase and tied with twine and a sprig of rosemary."
      },
      {
        id: "kh-18", name: "Waffle Bath Towel", category: "textiles", price: 5200, compareAt: 6000, axis: "Colour",
        variants: [
          { key: "oat", label: "Flax", tone: "flax", price: 5200, stock: 14 },
          { key: "peach", label: "Sage", tone: "sage", price: 5200, stock: 11 }
        ],
        photoVariant: "oat", photoShowsAll: true, rating: 4.6, reviews: 88, isNew: false, featured: 17, moods: ["slow-morning"],
        description: "A deep waffle weave that dries fast and keeps its loft. Lighter than terry, quicker on the line.",
        details: ["100% Turkish cotton", "70 × 140 cm", "Machine wash warm"],
        image: "textile-waffle-towel.png",
        alt: "Rolled flax waffle-weave towel standing on a folded sage towel."
      },
      {
        id: "kh-19", name: "Bouclé Cushion", category: "textiles", price: 8800, compareAt: null, axis: "Colour",
        variants: [
          { key: "cream", label: "Lichen", tone: "lichen", price: 8800, stock: 8 },
          { key: "rust", label: "Olive", tone: "olive", price: 8800, stock: 4 }
        ],
        photoVariant: "cream", rating: 4.7, reviews: 43, isNew: true, featured: 15, moods: ["rainy-day"],
        description: "Nubby wool bouclé over a feather insert that you can punch back into shape.",
        details: ["Wool and cotton bouclé, feather insert, concealed zip", "50 × 50 cm", "Dry clean the cover"],
        image: "textile-boucle-cushion.png",
        alt: "Square pale lichen-green wool bouclé cushion, slightly dented at the top."
      },
      {
        id: "kh-20", name: "Waxed Cotton Apron", category: "textiles", price: 6800, compareAt: null, axis: "Size",
        variants: [
          { key: "sm", label: "S/M", tone: null, price: 6800, stock: 12 },
          { key: "ml", label: "M/L", tone: null, price: 6800, stock: 10 }
        ],
        photoVariant: "sm", rating: 4.8, reviews: 61, isNew: false, featured: 20, moods: ["table", "gifting"],
        description: "A waxed cotton apron with cross-back straps that take the weight off your neck. One wide pocket.",
        details: ["Waxed cotton canvas, cotton webbing", "S/M 80 cm long; M/L 88 cm long", "Wipe clean; re-wax yearly"],
        image: "textile-waxed-apron.png",
        alt: "Olive waxed cotton apron with cross-back straps hanging from an oak peg."
      },
      {
        id: "kh-21", name: "Canopy Notebook, A5", category: "paper", price: 2200, compareAt: null, axis: "Cover",
        variants: [
          { key: "ember", label: "Moss", tone: "moss", price: 2200, stock: 50 },
          { key: "peach", label: "Sage", tone: "sage", price: 2200, stock: 36 }
        ],
        photoVariant: "ember", rating: 4.7, reviews: 240, isNew: false, featured: 21, moods: ["slow-morning", "gifting"],
        description: "An A5 notebook with a sewn spine that lies flat at any page. 192 dot-grid pages of 100 gsm paper.",
        details: ["Soft-touch gradient cover, exposed binding", "A5, 192 pages", "Fountain-pen friendly"],
        care: "Printed and sewn in Asheville on acid-free 100 gsm paper. Store flat and keep dry.",
        image: "paper-dusk-notebook.png",
        alt: "A5 notebook with a deep moss to pale sage gradient cover, with a second copy open behind it."
      },
      {
        id: "kh-22", name: "Gradient Letterpress Cards, Set of 8", category: "paper", price: 2600, compareAt: null, axis: "Set",
        variants: [
          { key: "set-of-8", label: "Set of 8", tone: "sage", price: 2600, stock: 44 }
        ],
        photoVariant: "set-of-8", rating: 4.8, reviews: 97, isNew: true, featured: 22, moods: ["gifting"],
        description: "Eight blank cards, each printed with its own soft gradient on thick cotton paper. Envelopes included.",
        details: ["600 gsm cotton paper, kraft envelopes", "A6 folded", "Blank inside"],
        care: "Letterpress-printed in small batches on 600 gsm cotton stock. Keep away from direct sunlight.",
        image: "paper-letter-cards.png",
        alt: "Fanned blank note cards in soft green gradients with kraft envelopes beneath."
      },
      {
        id: "kh-23", name: "Linen-Bound Recipe Journal", category: "paper", price: 4800, compareAt: null, axis: "Set",
        variants: [
          { key: "one-size", label: "One size", tone: "flax", price: 4800, stock: 16 }
        ],
        photoVariant: "one-size", rating: 4.9, reviews: 72, isNew: false, featured: 23, moods: ["table", "gifting"],
        description: "A linen-bound journal with four tabbed sections for the recipes worth writing down.",
        details: ["Linen cover, cloth spine, ribbon marker", "160 pages, 17 × 23 cm", "Tabs: Mornings, Mains, Sweets, Pantry"],
        care: "Bound in stonewashed European flax linen; wipe the cover gently with a dry cloth.",
        image: "paper-recipe-journal.png",
        alt: "Flax linen recipe journal with an olive spine and sage index tabs."
      },
      {
        id: "kh-24", name: "2027 Desk Calendar", category: "paper", price: 3000, compareAt: 3600, axis: "Set",
        variants: [
          { key: "one-size", label: "One size", tone: "chalk", price: 3000, stock: 27 }
        ],
        photoVariant: "one-size", rating: 4.5, reviews: 55, isNew: false, featured: 24, moods: ["slow-morning"],
        description: "Thirteen cards in an oak block: one card for each month of 2027 plus a 2028 overview card.",
        details: ["Oiled oak stand, 400 gsm cards", "12 × 15 cm", "Printed in Asheville"],
        care: "Printed on 400 gsm cotton card stock with an oiled oak stand; dust the oak block with a dry cloth.",
        image: "paper-desk-calendar.png",
        alt: "Oak block desk calendar holding a chalk card printed with a single moss-green fern frond."
      }
    ],
    testimonials: [
      {
        quote: "I bought one Bracken mug to try. I now own five, and the Forest glaze is still sold out, which I take personally.",
        name: "Priya Raman",
        role: "Verified buyer · Bracken Stoneware Mug",
        initials: "PR"
      },
      {
        quote: "The Fig Leaf candle smells like a greenhouse after rain. We light it when the dishes are done.",
        name: "Marcus Ellery",
        role: "Verified buyer · Fig Leaf Candle",
        initials: "ME"
      },
      {
        quote: "The linen throw arrived soft straight out of the box, and after three washes it is the softest thing in the house.",
        name: "Hana Okafor",
        role: "Verified buyer · Washed Linen Throw",
        initials: "HO"
      }
    ],
    states: [
      { code: "AL", name: "Alabama" }, { code: "AK", name: "Alaska" }, { code: "AZ", name: "Arizona" },
      { code: "AR", name: "Arkansas" }, { code: "CA", name: "California" }, { code: "CO", name: "Colorado" },
      { code: "CT", name: "Connecticut" }, { code: "DE", name: "Delaware" }, { code: "DC", name: "District of Columbia" },
      { code: "FL", name: "Florida" }, { code: "GA", name: "Georgia" }, { code: "HI", name: "Hawaii" },
      { code: "ID", name: "Idaho" }, { code: "IL", name: "Illinois" }, { code: "IN", name: "Indiana" },
      { code: "IA", name: "Iowa" }, { code: "KS", name: "Kansas" }, { code: "KY", name: "Kentucky" },
      { code: "LA", name: "Louisiana" }, { code: "ME", name: "Maine" }, { code: "MD", name: "Maryland" },
      { code: "MA", name: "Massachusetts" }, { code: "MI", name: "Michigan" }, { code: "MN", name: "Minnesota" },
      { code: "MS", name: "Mississippi" }, { code: "MO", name: "Missouri" }, { code: "MT", name: "Montana" },
      { code: "NE", name: "Nebraska" }, { code: "NV", name: "Nevada" }, { code: "NH", name: "New Hampshire" },
      { code: "NJ", name: "New Jersey" }, { code: "NM", name: "New Mexico" }, { code: "NY", name: "New York" },
      { code: "NC", name: "North Carolina" }, { code: "ND", name: "North Dakota" }, { code: "OH", name: "Ohio" },
      { code: "OK", name: "Oklahoma" }, { code: "OR", name: "Oregon" }, { code: "PA", name: "Pennsylvania" },
      { code: "RI", name: "Rhode Island" }, { code: "SC", name: "South Carolina" }, { code: "SD", name: "South Dakota" },
      { code: "TN", name: "Tennessee" }, { code: "TX", name: "Texas" }, { code: "UT", name: "Utah" },
      { code: "VT", name: "Vermont" }, { code: "VA", name: "Virginia" }, { code: "WA", name: "Washington" },
      { code: "WV", name: "West Virginia" }, { code: "WI", name: "Wisconsin" }, { code: "WY", name: "Wyoming" }
    ]
  };

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  const usdFmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const usdWholeFmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const dateFmt = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });

  function formatMoney(cents) {
    return usdFmt.format(cents / 100);
  }

  function formatFromMoney(cents) {
    return cents % 100 === 0 ? usdWholeFmt.format(cents / 100) : formatMoney(cents);
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Safe storage wrapper */
  const memStorage = new Map();
  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return memStorage.has(key) ? memStorage.get(key) : null;
    }
  }
  function storageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      memStorage.set(key, String(val));
    }
  }

  const CART_KEY = "archkiln.cart.v1";
  const CHECKOUT_KEY = "archkiln.checkout.v1";
  const LETTER_KEY = "archkiln.letter.v1";

  function defaultCheckout() {
    return {
      email: "",
      firstName: "",
      lastName: "",
      phone: "",
      letterOptIn: false,
      address1: "",
      address2: "",
      city: "",
      state: "",
      zip: "",
      shippingMethod: "standard",
      billingSame: true,
      billAddress1: "",
      billAddress2: "",
      billCity: "",
      billState: "",
      billZip: ""
    };
  }

  const state = {
    cart: { lines: [], promo: null },
    checkout: defaultCheckout(),
    lastOrder: null,
    activeCategoryTab: "ceramics",
    activeQuoteIndex: 0,
    activeVenn: null,
    l2VariantKey: "220g",
    pdp: {
      id: null,
      variantKey: null,
      qty: 1,
      crop: "full",
      accordion: "details",
      notifyOpen: false,
      notifyEmail: "",
      notifySent: false
    },
    checkoutUi: {
      summaryOpenMobile: false,
      placing: false,
      accountSaved: false
    },
    quickAddVariantProductId: null,
    openFilterDropdown: null,
    scrollTargetAfterRender: null,
    drawerOpen: false,
    mobileNavOpen: false,
    filterSheetOpen: false,
    zoomOpen: false,
    zoomState: { scale: 2, x: 0, y: 0 },
    lastFocusEl: null
  };

  function loadCartFromStorage() {
    const raw = storageGet(CART_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.lines)) {
        state.cart.lines = parsed.lines.filter(l => {
          const p = getProduct(l.id);
          const v = p && getVariant(p, l.key);
          return p && v && v.stock > 0 && Number(l.qty) >= 1;
        }).map(l => {
          const p = getProduct(l.id);
          const v = getVariant(p, l.key);
          return { id: p.id, key: v.key, qty: Math.min(Number(l.qty), Math.min(v.stock, 10)) };
        });
      }
      state.cart.promo = parsed && typeof parsed.promo === "string" && DATA.promoCodes[parsed.promo.toUpperCase()]
        ? parsed.promo.toUpperCase()
        : null;
    } catch (_) {}
  }

  function saveCartToStorage() {
    storageSet(CART_KEY, JSON.stringify({
      lines: state.cart.lines,
      promo: state.cart.promo
    }));
  }

  function loadCheckoutFromStorage() {
    const raw = storageGet(CHECKOUT_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state.checkout = { ...defaultCheckout(), ...parsed };
      }
    } catch (_) {}
  }

  function saveCheckoutToStorage() {
    const safe = { ...state.checkout };
    storageSet(CHECKOUT_KEY, JSON.stringify(safe));
  }

  /* Product helpers */
  function getProduct(id) {
    return DATA.products.find(p => p.id === id) || null;
  }

  function getVariant(product, key) {
    if (!product) return null;
    return product.variants.find(v => v.key === key) || product.variants[0] || null;
  }

  function isProductInStock(product) {
    return product.variants.some(v => v.stock > 0);
  }

  function getLowestInStockCount(product) {
    const inStock = product.variants.filter(v => v.stock > 0).map(v => v.stock);
    return inStock.length ? Math.min(...inStock) : 0;
  }

  function getProductTones(product) {
    const seen = new Set();
    const out = [];
    for (const v of product.variants) {
      if (v.tone && !seen.has(v.tone)) {
        seen.add(v.tone);
        out.push(v.tone);
      }
    }
    return out;
  }

  function hasPriceRange(product) {
    const prices = new Set(product.variants.map(v => v.price));
    return prices.size > 1;
  }

  function getToneObj(toneId) {
    return DATA.tones.find(t => t.id === toneId) || null;
  }

  function getCategoryObj(catId) {
    return DATA.categories.find(c => c.id === catId) || null;
  }

  /* Derived catalog metrics */
  function getCategoryStats(catId) {
    const items = DATA.products.filter(p => p.category === catId).sort((a, b) => a.featured - b.featured);
    const minPrice = Math.min(...items.map(p => p.price));
    return { items, count: items.length, minPrice };
  }

  function getMoodCount(mood) {
    if (mood.computed === "price < 4000") {
      return DATA.products.filter(p => p.price < 4000).length;
    }
    return DATA.products.filter(p => p.moods.includes(mood.id)).length;
  }

  function getStudioMetrics() {
    const pieceCount = DATA.products.length;
    const totalReviews = DATA.products.reduce((sum, p) => sum + p.reviews, 0);
    const weightedSum = DATA.products.reduce((sum, p) => sum + p.rating * p.reviews, 0);
    const meanRating = Number((weightedSum / totalReviews).toFixed(2)).toFixed(1);
    return {
      pieceCount,
      pieceLabel: String(pieceCount),
      kilnTemp: "1,240°C",
      totalReviews,
      totalReviewsLabel: totalReviews.toLocaleString("en-US"),
      meanRating
    };
  }

  /* Business day calculation */
  function addBusinessDays(startDate, businessDays) {
    const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    let rem = businessDays;
    while (rem > 0) {
      d.setDate(d.getDate() + 1);
      const day = d.getDay();
      if (day !== 0 && day !== 6) rem -= 1;
    }
    return d;
  }

  function formatDeliveryDate(maxDays) {
    return dateFmt.format(addBusinessDays(new Date(), maxDays));
  }

  /* Cart math (§3.2) */
  function getCartItemCount() {
    return state.cart.lines.reduce((s, l) => s + l.qty, 0);
  }

  function computeTotals(shippingMethodId = "standard", useShipping = true) {
    let subtotal = 0;
    const expanded = [];
    for (const line of state.cart.lines) {
      const product = getProduct(line.id);
      const variant = getVariant(product, line.key);
      if (!product || !variant) continue;
      const lineTotal = variant.price * line.qty;
      subtotal += lineTotal;
      expanded.push({ line, product, variant, lineTotal });
    }
    const promoCode = state.cart.promo && DATA.promoCodes[state.cart.promo] ? state.cart.promo : null;
    const promoObj = promoCode ? DATA.promoCodes[promoCode] : null;
    const discount = promoObj ? Math.round(subtotal * promoObj.value / 100) : 0;
    const net = subtotal - discount;
    let shipping = 0;
    const methodObj = DATA.shippingMethods.find(m => m.id === shippingMethodId) || DATA.shippingMethods[0];
    if (expanded.length > 0 && useShipping) {
      if (methodObj.freeOverThreshold && net >= DATA.freeShippingThreshold) {
        shipping = 0;
      } else {
        shipping = methodObj.price;
      }
    }
    const tax = Math.round(net * DATA.taxRate);
    const total = net + shipping + tax;
    const remainingForFree = Math.max(0, DATA.freeShippingThreshold - net);
    const freeProgress = Math.min(net / DATA.freeShippingThreshold, 1);
    return {
      expanded,
      subtotal,
      promoCode,
      promoObj,
      discount,
      net,
      shipping,
      shippingMethod: methodObj,
      tax,
      total,
      remainingForFree,
      freeProgress
    };
  }

  /* SVG icon helper */
  function icon(name, cls = "") {
    const c = cls ? ` class="${cls}"` : "";
    const base = `aria-hidden="true" focusable="false"${c}`;
    switch (name) {
      case "bag":
        return `<svg ${base} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5.5h11l-.9 8.2a1 1 0 0 1-1 .8H4.4a1 1 0 0 1-1-.8L2.5 5.5z"/><path d="M5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5"/></svg>`;
      case "close":
        return `<svg ${base} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>`;
      case "plus":
        return `<svg ${base} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>`;
      case "minus":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 7h9"/></svg>`;
      case "check":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-6.5"/></svg>`;
      case "chevron-left":
        return `<svg ${base} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8 10 12.5"/></svg>`;
      case "chevron-right":
        return `<svg ${base} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`;
      case "error":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1" y="1" width="12" height="12" rx="2"/><path d="M7 4v3.5" stroke-linecap="round"/><rect x="6.4" y="9.4" width="1.2" height="1.2" fill="currentColor" stroke="none"/></svg>`;
      case "truck":
        return `<svg ${base} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 3.5h8v7h-8z"/><path d="M9.5 6h3l2 2.2v2.3h-5"/><circle cx="4.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/></svg>`;
      case "globe":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="7" cy="7" r="5.5"/><ellipse cx="7" cy="7" rx="2.5" ry="5.5"/><path d="M1.8 7h10.4"/></svg>`;
      case "mail":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><rect x="1.5" y="3" width="11" height="8" rx="1.2"/><path d="M2 3.8L7 7.6l5-3.8"/></svg>`;
      case "pin":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><path d="M7 12.5s4-3.7 4-6.7a4 4 0 1 0-8 0c0 3 4 6.7 4 6.7z"/><circle cx="7" cy="5.8" r="1.3"/></svg>`;
      case "clock":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><circle cx="7" cy="7" r="5.5"/><path d="M7 4v3.2l2.2 1.3"/></svg>`;
      case "cup":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4h7v4.5a3.5 3.5 0 0 1-7 0V4z"/><path d="M9.5 5h1.3a1.5 1.5 0 0 1 0 3H9.5"/><path d="M3 12h6"/></svg>`;
      case "fold":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><rect x="2" y="3" width="10" height="8" rx="1.2"/><path d="M2 7h10"/></svg>`;
      case "drop":
        return `<svg ${base} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><path d="M7 2s3.8 4.4 3.8 6.8a3.8 3.8 0 1 1-7.6 0C3.2 6.4 7 2 7 2z"/></svg>`;
      case "star":
        return `<svg ${base} width="12" height="12" viewBox="0 0 12 12" fill="#6A7F4B"><path d="M6 1l1.45 3 3.3.45-2.4 2.3.58 3.25L6 8.45 3.07 10l.58-3.25-2.4-2.3 3.3-.45z"/></svg>`;
      case "spinner":
        return `<svg ${base} class="spin-ring" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6" stroke-opacity=".25"/><path d="M8 2a6 6 0 0 1 6 6" stroke-linecap="round"/></svg>`;
      case "empty-rings":
        return `<svg ${base} class="empty-rings-svg" width="96" height="96" viewBox="0 0 96 96" fill="none" stroke="#1B2A1F" stroke-opacity=".3" stroke-width="1"><circle cx="48" cy="48" r="40"/><circle cx="48" cy="48" r="30"/><circle cx="48" cy="48" r="20"/></svg>`;
      case "promise-payment":
        return `<svg ${base} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="10" rx="1.5"/><circle cx="9" cy="9" r="2"/><path d="M5 7h.01M13 11h.01"/></svg>`;
      case "promise-return":
        return `<svg ${base} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7.5h6.5a3.5 3.5 0 1 1 0 7H6"/><path d="M7 5L4.5 7.5 7 10"/></svg>`;
      case "promise-dispatch":
        return `<svg ${base} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5.5L9 2.5l6.5 3v7L9 15.5l-6.5-3v-7z"/><path d="M2.5 5.5L9 8.5l6.5-3"/><path d="M9 8.5v7"/></svg>`;
      case "promise-studio":
        return `<svg ${base} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 5.5l2 2-5.5 5.5a2 2 0 0 1-2.8 0l-2.7-2.7a2 2 0 0 1 0-2.8L6 5"/><path d="M7.5 4.5l3 3-2 2-3-3z"/><path d="M10.5 11.5l1.5 1.5"/></svg>`;
      default:
        return "";
    }
  }

  function logoMarkup(size = "header", interactive = false) {
    const w = size === "footer" ? 24 : 20;
    const h = size === "footer" ? 19 : 16;
    const mark = `<svg width="${w}" height="${h}" viewBox="0 0 20 16" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="M0 16 V8 A10 8 0 0 1 20 8 V16 Z M6 16 V11 A4 4 0 0 1 14 11 V16 Z"/></svg>`;
    const cls = size === "footer" ? "logo logo--footer" : "logo";
    if (interactive) {
      return `<a href="#/" class="${cls}" aria-label="Archkiln, home">${mark}<span>Archkiln</span></a>`;
    }
    return `<span class="${cls}" aria-hidden="true">${mark}<span>Archkiln</span></span>`;
  }

  function starsSvg(rating) {
    const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
    const clipId = `stars-clip-${String(rating).replace(".", "")}-${Math.random().toString(36).slice(2, 6)}`;
    const starPaths = [0, 16, 32, 48, 64].map(dx =>
      `<path transform="translate(${dx},0)" d="M7 1.2l1.7 3.5 3.8.54-2.75 2.66.66 3.78L7 9.9 3.59 11.68l.66-3.78L1.5 5.24l3.8-.54z"/>`
    ).join("");
    return `<svg class="stars-svg" width="80" height="14" viewBox="0 0 80 14" role="img" aria-label="Rated ${rating} out of 5" focusable="false"><defs><clipPath id="${clipId}"><rect x="0" y="0" width="${(pct / 100) * 80}" height="14"/></clipPath></defs><g fill="none" stroke="#747D71" stroke-width="1" stroke-linejoin="round">${starPaths}</g><g fill="#6A7F4B" clip-path="url(#${clipId})">${starPaths}</g></svg>`;
  }

  function productImgTag(product, { eager = false, altText = product.alt, extraStyle = "", compactFallback = false } = {}) {
    const loadAttr = eager ? `loading="eager" fetchpriority="high"` : `loading="lazy"`;
    return `<img src="https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/${escHtml(product.image)}" alt="${escHtml(altText)}" width="800" height="1000" ${loadAttr} decoding="async" style="aspect-ratio:4/5;object-fit:cover;${extraStyle}" data-fallback-name="${escHtml(product.name)}"${compactFallback ? ' data-fallback-compact="1"' : ""}>`;
  }

  /* Product image fallback handler (no broken icons ever) */
  function applyImgFallback(img) {
    if (!img || img.dataset.fallbackApplied === "1") return;
    img.dataset.fallbackApplied = "1";
    img.style.display = "none";
    const parent = img.parentElement;
    if (!parent) return;
    if (parent.querySelector(".img-fallback")) return;
    const box = document.createElement("div");
    const isCompact = img.dataset.fallbackCompact === "1";
    box.className = isCompact ? "img-fallback img-fallback--compact" : "img-fallback";
    box.setAttribute("aria-hidden", "true");
    box.textContent = isCompact ? (img.dataset.fallbackName || "").slice(0, 1) : (img.dataset.fallbackName || "");
    parent.appendChild(box);
  }

  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG") {
      applyImgFallback(t);
    }
  }, true);

  /* Live announcements & toasts */
  function announce(msg) {
    const el = document.getElementById("route-announcer");
    if (!el) return;
    el.textContent = "";
    requestAnimationFrame(() => {
      el.textContent = msg;
    });
  }

  function showToast(message, actionLabel = null, actionFn = null) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    while (region.children.length >= 2) {
      region.firstElementChild.remove();
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    const span = document.createElement("span");
    span.textContent = message;
    toast.appendChild(span);

    let timer = null;
    const ttl = actionLabel ? 6000 : 4000;
    const dismiss = () => {
      if (timer) clearTimeout(timer);
      toast.remove();
    };
    const startTimer = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(dismiss, ttl);
    };

    if (actionLabel && typeof actionFn === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-action";
      btn.textContent = actionLabel;
      btn.addEventListener("click", () => {
        dismiss();
        actionFn();
      });
      toast.appendChild(btn);
    }

    toast.addEventListener("mouseenter", () => { if (timer) clearTimeout(timer); });
    toast.addEventListener("mouseleave", startTimer);
    toast.addEventListener("focusin", () => { if (timer) clearTimeout(timer); });
    toast.addEventListener("focusout", startTimer);

    region.appendChild(toast);
    startTimer();
  }

  /* Route parsing */
  function parseHash() {
    const raw = window.location.hash || "#/";
    const clean = raw.startsWith("#") ? raw.slice(1) : raw;
    const [pathPart, queryPart = ""] = clean.split("?");
    const path = pathPart || "/";
    const params = new URLSearchParams(queryPart);
    return { path, params };
  }

  function getShopStateFromParams(params) {
    return {
      cats: (params.get("cat") || "").split(",").filter(Boolean),
      moods: (params.get("mood") || "").split(",").filter(Boolean),
      prices: (params.get("price") || "").split(",").filter(Boolean),
      tones: (params.get("tone") || "").split(",").filter(Boolean),
      sale: params.get("sale") === "1",
      stock: params.get("stock") === "1",
      sort: params.get("sort") || "featured",
      q: params.get("q") || ""
    };
  }

  function shopStateToHash(shop) {
    const params = new URLSearchParams();
    if (shop.cats.length) params.set("cat", shop.cats.join(","));
    if (shop.moods.length) params.set("mood", shop.moods.join(","));
    if (shop.prices.length) params.set("price", shop.prices.join(","));
    if (shop.tones.length) params.set("tone", shop.tones.join(","));
    if (shop.sale) params.set("sale", "1");
    if (shop.stock) params.set("stock", "1");
    if (shop.sort && shop.sort !== "featured") params.set("sort", shop.sort);
    if (shop.q.trim()) params.set("q", shop.q.trim());
    const qs = params.toString();
    return qs ? `#/shop?${qs}` : "#/shop";
  }

  function productMatchesShop(product, shop, ignoreGroup = null) {
    if (ignoreGroup !== "cat" && shop.cats.length && !shop.cats.includes(product.category)) return false;
    if (ignoreGroup !== "mood" && shop.moods.length) {
      const ok = shop.moods.some(m => m === "under-40" ? product.price < 4000 : product.moods.includes(m));
      if (!ok) return false;
    }
    if (ignoreGroup !== "price" && shop.prices.length) {
      const ok = shop.prices.some(pid => {
        const band = DATA.priceBands.find(b => b.id === pid);
        return band && product.price >= band.min && product.price <= band.max;
      });
      if (!ok) return false;
    }
    if (ignoreGroup !== "tone" && shop.tones.length) {
      const pTones = getProductTones(product);
      if (!shop.tones.some(t => pTones.includes(t))) return false;
    }
    if (ignoreGroup !== "sale" && shop.sale && product.compareAt === null) return false;
    if (ignoreGroup !== "stock" && shop.stock && !isProductInStock(product)) return false;
    if (shop.q.trim()) {
      const q = shop.q.trim().toLowerCase();
      const hay = `${product.name} ${product.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function sortProducts(list, sortKey) {
    const arr = list.slice();
    switch (sortKey) {
      case "price-asc":
        return arr.sort((a, b) => a.price - b.price || a.featured - b.featured);
      case "price-desc":
        return arr.sort((a, b) => b.price - a.price || a.featured - b.featured);
      case "newest":
        return arr.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.featured - b.featured);
      case "rating":
        return arr.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      default:
        return arr.sort((a, b) => a.featured - b.featured);
    }
  }

  /* Cart mutations */
  function addToCart(productId, variantKey, qty = 1, { openDrawerOnAdd = false, silent = false } = {}) {
    const product = getProduct(productId);
    const variant = getVariant(product, variantKey);
    if (!product || !variant || variant.stock <= 0) return false;
    const cap = Math.min(variant.stock, 10);
    const existing = state.cart.lines.find(l => l.id === product.id && l.key === variant.key);
    if (existing) {
      if (existing.qty >= cap) {
        showToast(`Only ${variant.stock} in stock for ${product.name}, ${variant.label}.`);
        return false;
      }
      existing.qty = Math.min(cap, existing.qty + qty);
    } else {
      state.cart.lines.push({ id: product.id, key: variant.key, qty: Math.min(cap, Math.max(1, qty)) });
    }
    saveCartToStorage();
    updateBagBadge(true);
    const totalCount = getCartItemCount();
    announce(`Added ${product.name}, ${variant.label}. Bag has ${totalCount} ${totalCount === 1 ? "item" : "items"}.`);
    if (openDrawerOnAdd) {
      openDrawer();
    } else if (!silent) {
      showToast(`Added ${product.name}, ${variant.label}.`, "View bag", () => openDrawer());
    }
    if (parseHash().path === "/cart") renderCurrentRoute({ preserveFocus: true });
    return true;
  }

  function setLineQty(index, nextQty) {
    const line = state.cart.lines[index];
    if (!line) return;
    const product = getProduct(line.id);
    const variant = getVariant(product, line.key);
    if (!product || !variant) return;
    const cap = Math.min(variant.stock, 10);
    const clamped = Math.max(1, Math.min(cap, nextQty));
    line.qty = clamped;
    saveCartToStorage();
    updateBagBadge(true);
    if (state.drawerOpen) renderDrawer();
    if (parseHash().path === "/cart") renderCartDynamic();
  }

  function removeLineAt(index, withAnimation = true) {
    const line = state.cart.lines[index];
    if (!line) return;
    const product = getProduct(line.id);
    const snapshot = { ...line };
    const finishRemove = () => {
      state.cart.lines.splice(index, 1);
      saveCartToStorage();
      updateBagBadge(true);
      const count = getCartItemCount();
      announce(`Removed ${product ? product.name : "item"}. Bag has ${count} ${count === 1 ? "item" : "items"}.`);
      if (state.drawerOpen) renderDrawer();
      const route = parseHash().path;
      if (route === "/cart") renderCurrentRoute({ preserveFocus: true });
      else if (route.startsWith("/checkout") && state.cart.lines.length === 0) {
        window.location.hash = "#/cart";
      }
      showToast(`Removed ${product ? product.name : "item"}.`, "Undo", () => {
        const insertAt = Math.min(index, state.cart.lines.length);
        state.cart.lines.splice(insertAt, 0, snapshot);
        saveCartToStorage();
        updateBagBadge(true);
        if (state.drawerOpen) renderDrawer();
        if (parseHash().path === "/cart") renderCurrentRoute({ preserveFocus: true });
      });
    };

    const row = document.querySelector(`.cart-line-row[data-line-index="${index}"]`);
    if (withAnimation && row && !prefersReducedMotion()) {
      row.classList.add("is-removing");
      setTimeout(finishRemove, 240);
    } else {
      finishRemove();
    }
  }

  function updateBagBadge(bump = false) {
    const count = getCartItemCount();
    const btn = document.getElementById("header-bag-btn");
    const badge = document.getElementById("header-bag-count");
    if (btn) btn.setAttribute("aria-label", `Bag, ${count} ${count === 1 ? "item" : "items"}`);
    if (badge) {
      badge.textContent = String(count);
      if (bump && !prefersReducedMotion()) {
        badge.classList.remove("is-bumping");
        void badge.offsetWidth;
        badge.classList.add("is-bumping");
      }
    }
  }

  /* Product card renderer */
  function renderProductCard(product, { eager = false } = {}) {
    const cat = getCategoryObj(product.category);
    const inStock = isProductInStock(product);
    const lowStock = getLowestInStockCount(product);
    const ranged = hasPriceRange(product);
    const tones = getProductTones(product);
    const multiVariant = product.variants.length > 1;
    const singleVariant = product.variants[0];
    const sheetOpen = state.quickAddVariantProductId === product.id;

    const badges = [];
    if (product.isNew) badges.push(`<span class="pill pill--lichen">New</span>`);
    if (product.compareAt !== null) badges.push(`<span class="pill pill--moss">Sale</span>`);
    if (!inStock) badges.push(`<span class="pill pill--forest">Sold out</span>`);
    else if (lowStock > 0 && lowStock <= 5) badges.push(`<span class="pill pill--paper">Only ${lowStock} left</span>`);

    const priceHtml = product.compareAt !== null
      ? `<span class="t-price p-card-price-sale">${formatMoney(product.price)}</span><span class="p-card-price-compare">${formatMoney(product.compareAt)}</span>`
      : `<span class="t-price">${ranged ? `From ${formatMoney(product.price)}` : formatMoney(product.price)}</span>`;

    let swatchHtml = "";
    if (tones.length) {
      const visibleTones = tones.slice(0, 4);
      const extra = tones.length - visibleTones.length;
      const axisWord = product.axis.toLowerCase();
      swatchHtml = `
        <div class="swatch-row">
          <span class="sr-only">${product.variants.length} ${axisWord}${product.variants.length > 1 ? "s" : ""}</span>
          ${visibleTones.map(tid => {
            const t = getToneObj(tid);
            return `<span class="swatch-dot" aria-hidden="true" style="background:${t ? t.hex : "#C8D3B3"}"></span>`;
          }).join("")}
          ${extra > 0 ? `<span class="t-micro" aria-hidden="true">+${extra}</span>` : ""}
        </div>`;
    }

    const sheetHtml = sheetOpen && multiVariant ? `
      <div class="variant-sheet" role="dialog" aria-label="Choose ${escHtml(product.axis.toLowerCase())} for ${escHtml(product.name)}" data-variant-sheet="${product.id}">
        <div class="variant-sheet-head">
          <span class="t-label">Choose ${escHtml(product.axis.toLowerCase())}</span>
          <button type="button" class="icon-btn" style="width:28px;height:28px;min-width:28px;min-height:28px;border:0" data-action="close-variant-sheet" aria-label="Close options">${icon("close")}</button>
        </div>
        <div class="variant-sheet-chips">
          ${product.variants.map(v => {
            const t = v.tone ? getToneObj(v.tone) : null;
            return `<button type="button" class="variant-mini-chip" data-action="pick-quick-variant" data-product-id="${product.id}" data-variant-key="${v.key}" ${v.stock === 0 ? "disabled" : ""}>
              ${t ? `<span class="swatch-dot" aria-hidden="true" style="background:${t.hex}"></span>` : ""}
              <span>${escHtml(v.label)}</span>
            </button>`;
          }).join("")}
        </div>
      </div>` : "";

    return `
      <article class="p-card" data-stagger>
        <div class="p-card-media">
          ${productImgTag(product, { eager })}
          <div class="p-card-badges">${badges.join("")}</div>
          <button
            type="button"
            class="quick-add-btn"
            data-action="quick-add"
            data-product-id="${product.id}"
            aria-label="${inStock ? `Quick add ${escHtml(product.name)}` : `${escHtml(product.name)} sold out`}"
            ${inStock ? "" : "disabled"}
            ${!multiVariant && singleVariant ? `data-variant-key="${singleVariant.key}"` : ""}
          >${icon("plus")}</button>
          ${sheetHtml}
        </div>
        <div class="p-card-body">
          <h3 class="t-card-title p-card-title">
            <a href="#/product/${product.id}">${escHtml(product.name)}</a>
          </h3>
          <div class="p-card-meta t-micro">
            <span>${escHtml(cat ? cat.name : product.category)}</span>
            <span class="p-card-rating">${icon("star")}<span>${product.rating.toFixed(1)}</span></span>
          </div>
          <div class="p-card-price-row">${priceHtml}</div>
          ${swatchHtml}
        </div>
      </article>`;
  }

  /* Header renderer */
  function renderHeader(route) {
    const header = document.getElementById("site-header");
    if (!header) return;
    const isCheckout = route.path.startsWith("/checkout");
    if (isCheckout) {
      header.innerHTML = `
        <div class="header-inner">
          ${logoMarkup("header", true)}
          <div class="checkout-header-meta">
            <span class="t-micro" style="color:rgba(238,240,227,.75)">Secure checkout</span>
            <a href="#/cart" class="checkout-back-link">Back to bag</a>
          </div>
        </div>`;
      return;
    }

    let activeCat = route.path === "/shop" ? (route.params.get("cat") || "all") : "";
    if (route.path.startsWith("/product/")) {
      const pdpProd = getProduct(route.path.slice("/product/".length));
      if (pdpProd) activeCat = pdpProd.category;
    }
    const isShopAll = route.path === "/shop" && !route.params.get("cat");
    const isAbout = route.path === "/about";
    const count = getCartItemCount();
    const navItems = [
      { label: "Shop all", href: "#/shop", key: "all" },
      { label: "Ceramics", href: "#/shop?cat=ceramics", key: "ceramics" },
      { label: "Candles", href: "#/shop?cat=candles", key: "candles" },
      { label: "Textiles", href: "#/shop?cat=textiles", key: "textiles" },
      { label: "Paper", href: "#/shop?cat=paper", key: "paper" },
      { label: "About", href: "#/about", key: "about" }
    ];

    header.innerHTML = `
      <div class="header-inner">
        ${logoMarkup("header", true)}
        <nav class="header-nav" aria-label="Main">
          ${navItems.map(item => {
            const current = (item.key === "all" && isShopAll) || (item.key === "about" && isAbout) || (item.key !== "all" && item.key !== "about" && activeCat === item.key);
            return `<a href="${item.href}"${current ? ' aria-current="page"' : ""}>${item.label}</a>`;
          }).join("")}
        </nav>
        <div class="header-actions">
          <button type="button" class="menu-btn" data-action="open-mobile-nav" aria-expanded="${state.mobileNavOpen}" aria-controls="mobile-nav">Menu</button>
          <button type="button" class="bag-btn" id="header-bag-btn" data-action="open-drawer" aria-expanded="${state.drawerOpen}" aria-controls="drawer" aria-label="Bag, ${count} ${count === 1 ? "item" : "items"}">
            <span>Bag</span>
            <span class="bag-badge" id="header-bag-count">${count}</span>
          </button>
        </div>
      </div>`;
  }

  /* Footer renderer */
  function renderFooter() {
    return `
      <footer class="panel surface-paper span-12 site-footer reveal-panel">
        <div class="footer-top">
          <div class="footer-brand-col">
            <h2 class="t-display-2">Connect<br>with us</h2>
            <div>${logoMarkup("footer", true)}</div>
          </div>
          <div class="footer-contact-col">
            <div class="contact-row">
              <span class="contact-circle" aria-hidden="true">${icon("globe")}</span>
              <span>${escHtml(DATA.brand.site)}</span>
            </div>
            <div class="contact-row">
              <span class="contact-circle" aria-hidden="true">${icon("mail")}</span>
              <a href="mailto:${escHtml(DATA.brand.email)}">${escHtml(DATA.brand.email)}</a>
            </div>
            <div class="contact-row">
              <span class="contact-circle" aria-hidden="true">${icon("pin")}</span>
              <span>Studio: 41 Haywood Road, Asheville, NC</span>
            </div>
            <div class="contact-row">
              <span class="contact-circle" aria-hidden="true">${icon("clock")}</span>
              <span>Visits Thursdays 4–7 pm after the firing</span>
            </div>
          </div>
        </div>

        <div class="footer-cols">
          <div>
            <div class="t-micro footer-col-head">Shop</div>
            <ul class="footer-col-list">
              <li><a href="#/shop">All pieces</a></li>
              <li><a href="#/shop?cat=ceramics">Ceramics</a></li>
              <li><a href="#/shop?cat=candles">Candles</a></li>
              <li><a href="#/shop?cat=textiles">Textiles</a></li>
              <li><a href="#/shop?cat=paper">Paper</a></li>
            </ul>
          </div>
          <div>
            <div class="t-micro footer-col-head">Help</div>
            <ul class="footer-col-list">
              <li><button type="button" data-action="footer-shipping-toast">Shipping &amp; returns</button></li>
              <li><button type="button" data-action="care-toast">Care notes</button></li>
              <li><a href="mailto:${escHtml(DATA.brand.email)}">Contact</a></li>
            </ul>
          </div>
          <div>
            <div class="t-micro footer-col-head">Studio</div>
            <ul class="footer-col-list">
              <li><a href="#/" data-scroll="studio">Our kiln</a></li>
              <li><a href="#/" data-scroll="letter">The letter</a></li>
            </ul>
          </div>
          <div>
            <div class="t-micro footer-col-head">Legal</div>
            <ul class="footer-col-list">
              <li><button type="button" data-action="legal-toast">Privacy</button></li>
              <li><button type="button" data-action="legal-toast">Terms</button></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="t-body-sm footer-honesty">${escHtml(DATA.brand.honesty)}</p>
          <span class="t-micro">Asheville, NC · Set in Fraunces and Hanken Grotesk</span>
        </div>
      </footer>`;
  }

  /* Landing L5 event card markup */
  function renderCategoryEventCard(catId) {
    const cat = getCategoryObj(catId) || DATA.categories[0];
    const stats = getCategoryStats(cat.id);
    const lead = stats.items[0];
    const thumbs = stats.items.slice(0, 3);
    const extra = Math.max(0, stats.count - 3);
    return `
      <div class="event-card-head">
        <span class="event-card-name">${escHtml(cat.name)}</span>
        <div class="event-card-pills">
          <span class="pill pill--sage">${stats.count} pieces</span>
          <span class="pill pill--sage">from ${formatFromMoney(stats.minPrice)}</span>
        </div>
      </div>
      <div class="event-media">
        ${lead ? productImgTag(lead, { altText: "" }) : ""}
      </div>
      <h3 class="event-card-title">${escHtml(cat.line)}</h3>
      <div class="event-card-foot">
        <div class="avatar-row" aria-hidden="true">
          ${thumbs.map(p => `<span class="avatar-thumb">${productImgTag(p, { altText: "", compactFallback: true })}</span>`).join("")}
          ${extra > 0 ? `<span class="pill pill--sage avatar-more">+${extra}</span>` : ""}
        </div>
        <a href="#/shop?cat=${cat.id}" class="text-link">Shop ${cat.name.toLowerCase()} →</a>
      </div>`;
  }

  /* View 1: Landing (#/) */
  function renderLanding() {
    const heroCandle = getProduct("kh-09");
    const l2Var = getVariant(heroCandle, state.l2VariantKey) || heroCandle.variants[0];
    const bestsellers = DATA.products.slice().sort((a, b) => a.featured - b.featured).slice(0, 8);
    const metrics = getStudioMetrics();
    const quote = DATA.testimonials[state.activeQuoteIndex] || DATA.testimonials[0];
    const savedLetter = storageGet(LETTER_KEY);
    const mastLines = DATA.copy.heroMast || ["After", "sunset"];
    const hp = DATA.heroPhoto;
    const hlSplit = DATA.copy.heroHeadline.match(/^(.*?)\s+(for quiet evenings\.)$/i);
    const stmtA = hlSplit ? hlSplit[1] : DATA.copy.heroHeadline;
    const stmtB = hlSplit ? hlSplit[2] : "";

    return `
      <div class="panel-grid">
        <!-- L1 Hero -->
        <section class="panel surface-canopy has-grain span-12 l1-hero reveal-panel">
          <div class="l1-mast is-pending" data-mast>
            <h1 class="l1-mast-title" tabindex="-1">
              <span class="l1-mast-line">${escHtml(mastLines[0])}</span> <span class="l1-mast-line">${escHtml(mastLines[1])}</span>
            </h1>
            <div class="l1-photo-frame">
              <img class="l1-photo" src="${escHtml(hp.src)}"
                   srcset="${escHtml(hp.src688)} 688w, ${escHtml(hp.src)} 1376w"
                   sizes="(min-width: 1024px) 660px, 54vw"
                   width="${hp.width}" height="${hp.height}" alt="${escHtml(hp.alt)}"
                   loading="eager" fetchpriority="high" decoding="async"
                   data-fallback-name="">
            </div>
          </div>
          <div class="l1-split">
            <p class="t-hero-statement l1-statement"><span>${escHtml(stmtA)}</span>${stmtB ? ` <span>${escHtml(stmtB)}</span>` : ""}</p>
            <div class="l1-aside">
              <p class="t-body l1-body">${escHtml(DATA.copy.heroBody)}</p>
              <div class="l1-ctas">
                <a href="#/shop" class="btn btn-primary-dark">${escHtml(DATA.copy.heroPrimary)}</a>
                <a href="#/shop?cat=candles" class="btn btn-outline-dark">${escHtml(DATA.copy.heroGhost)}</a>
              </div>
            </div>
          </div>
        </section>

        <!-- L2 Featured product -->
        <section class="panel surface-paper span-4 l2-panel reveal-panel" aria-labelledby="l2-heading">
          <h2 id="l2-heading" class="sr-only">Featured piece</h2>
          <div class="l2-card">
            <div class="l2-media-col">
              <span class="t-micro" style="color:var(--ink-muted)">${escHtml(DATA.copy.featuredEyebrow)}</span>
              <div class="img-well" style="margin-top:8px">
                ${productImgTag(heroCandle, { eager: false })}
              </div>
            </div>
            <div class="l2-info">
              <h3 class="t-card-title">${escHtml(heroCandle.name)}</h3>
              <div class="t-price" id="l2-price">${formatMoney(l2Var.price)}</div>
              <div class="l2-variants" role="group" aria-label="Candle size">
                ${heroCandle.variants.map(v => `
                  <button type="button" class="l2-chip" data-action="l2-variant" data-variant-key="${v.key}" aria-pressed="${v.key === l2Var.key}">${escHtml(v.label)}</button>
                `).join("")}
              </div>
              <button type="button" class="btn btn-primary btn-full" id="l2-add-btn" data-action="l2-add" data-product-id="${heroCandle.id}" data-variant-key="${l2Var.key}">
                Add to bag · ${formatMoney(l2Var.price)}
              </button>
            </div>
          </div>
        </section>

        <div class="panel-stack span-8">
          <!-- L3 Shop by mood -->
          <section class="panel surface-canopy has-grain l3-moods reveal-panel">
            <h2 class="t-h3">${escHtml(DATA.copy.moodTitle)}</h2>
            <p class="t-body-sm l3-sub">${escHtml(DATA.copy.moodSub)}</p>
            <div class="mood-cloud">
              ${DATA.moods.map((m, idx) => {
                const count = getMoodCount(m);
                const href = m.id === "under-40" ? "#/shop?price=u40" : `#/shop?mood=${m.id}`;
                return `<a href="${href}" class="mood-chip" data-stagger style="transition-delay:${Math.min(idx, 7) * 60}ms"><span>${escHtml(m.label)}</span><span class="mood-chip-count">${count}</span></a>`;
              }).join("")}
            </div>
          </section>

          <!-- L4 Brand note -->
          <section class="panel surface-paper l4-note reveal-panel" id="studio" aria-labelledby="l4-heading">
            <h2 id="l4-heading" class="sr-only">About Archkiln Studio</h2>
            <div class="l4-top">
              ${logoMarkup("header", false)}
              <p class="t-body-sm l4-justified">${escHtml(DATA.copy.noteParagraph)}</p>
            </div>
            <div class="l4-facts">
              <div>
                <span class="t-stat l4-fact-val">2019</span>
                <span class="t-label l4-fact-label">First firing</span>
              </div>
              <div>
                <span class="t-stat l4-fact-val">7</span>
                <span class="t-label l4-fact-label">People in the studio</span>
              </div>
            </div>
          </section>
        </div>

        <!-- L5 Categories ledger index -->
        <section class="panel surface-mist has-grain span-6 l5-categories reveal-panel" aria-labelledby="l5-heading">
          <h2 id="l5-heading" class="sr-only">Categories</h2>
          <div class="tab-stack" data-tab-group="l5">
            ${DATA.categories.map((c, idx) => {
              const expanded = c.id === state.activeCategoryTab;
              const num = String(idx + 1).padStart(2, "0");
              return `<button type="button" class="stack-tab" data-action="l5-tab" data-cat-id="${c.id}" aria-expanded="${expanded}" aria-controls="l5-event-card">
                <span class="ledger-key" style="--key-color:${c.tab}" aria-hidden="true"></span>
                <span class="t-micro ledger-num">${num}</span>
                <span class="ledger-title">${escHtml(c.name)}</span>
                <span class="stack-tab-plus">${icon("plus")}</span>
              </button>${expanded ? `<div class="event-card" id="l5-event-card" role="region" aria-label="Selected category">${renderCategoryEventCard(state.activeCategoryTab)}</div>` : ""}`;
            }).join("")}
          </div>
        </section>

        <!-- L7 Studio numbers -->
        <section class="panel surface-forest surface-dark span-6 l7-stats reveal-panel" id="l7-panel">
          <h2 class="t-h3">${escHtml(DATA.copy.statsTitle)}</h2>
          <div class="stat-list">
            <div class="ledger-row" data-stagger>
              <span class="ledger-label">Pieces this season:</span>
              <span class="ledger-leader" aria-hidden="true"></span>
              <span class="t-stat ledger-val" aria-label="${metrics.pieceLabel}"><span class="count-num" aria-hidden="true" data-count-type="int" data-target="${metrics.pieceCount}">${metrics.pieceLabel}</span></span>
            </div>
            <div class="ledger-row" data-stagger style="transition-delay:60ms">
              <span class="ledger-label">Kiln temperature:</span>
              <span class="ledger-leader" aria-hidden="true"></span>
              <span class="t-stat ledger-val" aria-label="1,240°C"><span class="count-num" aria-hidden="true" data-count-type="temp" data-target="1240">1,240°C</span></span>
            </div>
            <div class="ledger-row" data-stagger style="transition-delay:120ms">
              <span class="ledger-label">Customer reviews:</span>
              <span class="ledger-leader" aria-hidden="true"></span>
              <span class="t-stat ledger-val" aria-label="${metrics.totalReviewsLabel}"><span class="count-num" aria-hidden="true" data-count-type="int" data-target="${metrics.totalReviews}">${metrics.totalReviewsLabel}</span></span>
            </div>
            <div class="ledger-row" data-stagger style="transition-delay:180ms">
              <span class="ledger-label">Average rating:</span>
              <span class="ledger-leader" aria-hidden="true"></span>
              <span class="t-stat ledger-val" aria-label="${metrics.meanRating}"><span class="count-num" aria-hidden="true" data-count-type="dec1" data-target="${metrics.meanRating}">${metrics.meanRating}</span></span>
            </div>
          </div>
          <button type="button" class="text-link text-link--dark t-micro" data-action="care-toast">${escHtml(DATA.copy.statsFooter)}</button>
        </section>

        <!-- L6 Bestsellers -->
        <section class="panel surface-paper span-12 reveal-panel">
          <div class="section-head">
            <h2 class="t-display-2">${escHtml(DATA.copy.bestsellersTitle)}</h2>
            <a href="#/shop" class="text-link">View all 24 →</a>
          </div>
          <p class="t-body section-sub">${escHtml(DATA.copy.bestsellersSub)}</p>
          <div class="product-grid">
            ${bestsellers.map(p => renderProductCard(p)).join("")}
          </div>
        </section>

        <!-- L10a Material essentials Venn -->
        <section class="panel surface-canopy has-grain span-4 l10a-venn reveal-panel">
          <h2 class="t-h3">${escHtml(DATA.copy.vennTitle)}</h2>
          <svg class="venn-svg" viewBox="0 0 360 300" role="group" aria-label="Material essentials Venn diagram">
            <g class="venn-group" role="button" tabindex="0" data-action="venn-pick" data-venn="clay" aria-pressed="${state.activeVenn === "clay"}" aria-label="Clay">
              <circle class="venn-circle" cx="130" cy="120" r="92"/>
              <text x="108" y="108" text-anchor="middle" fill="#EEF0E3" font-family="Fraunces, Georgia, serif" font-size="18" font-weight="400">Clay</text>
            </g>
            <g class="venn-group" role="button" tabindex="0" data-action="venn-pick" data-venn="wax" aria-pressed="${state.activeVenn === "wax"}" aria-label="Wax">
              <circle class="venn-circle" cx="230" cy="120" r="92"/>
              <text x="252" y="108" text-anchor="middle" fill="#EEF0E3" font-family="Fraunces, Georgia, serif" font-size="18" font-weight="400">Wax</text>
            </g>
            <g class="venn-group" role="button" tabindex="0" data-action="venn-pick" data-venn="linen" aria-pressed="${state.activeVenn === "linen"}" aria-label="Linen">
              <circle class="venn-circle" cx="180" cy="205" r="92"/>
              <text x="180" y="242" text-anchor="middle" fill="#EEF0E3" font-family="Fraunces, Georgia, serif" font-size="18" font-weight="400">Linen</text>
            </g>
            <text x="180" y="152" text-anchor="middle" fill="#EEF0E3" font-family="Hanken Grotesk, sans-serif" font-size="11" font-weight="500" pointer-events="none">Archkiln</text>
          </svg>
          <p class="t-body-sm venn-caption" id="venn-caption" aria-live="polite">${escHtml(state.activeVenn ? DATA.copy.vennCaptions[state.activeVenn] : DATA.copy.vennDefault)}</p>
        </section>

        <!-- L9 Testimonial -->
        <section class="panel surface-paper span-4 l9-quote reveal-panel" aria-labelledby="l9-heading">
          <h2 id="l9-heading" class="sr-only">Customer notes</h2>
          <div class="quote-grid">
            <div class="quote-stage" id="l9-quote-stage" aria-live="polite">
              <p class="t-quote quote-text">${escHtml(quote.quote)}</p>
              <div class="quote-attr">
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                  <rect x="0.5" y="0.5" width="31" height="31" rx="2" fill="#C8D3B3" stroke="#1B2A1F" stroke-width="1"/>
                  <text x="16" y="20" text-anchor="middle" fill="#1B2A1F" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="600">${escHtml(quote.initials)}</text>
                </svg>
                <div>
                  <div class="quote-name">${escHtml(quote.name)}</div>
                  <div class="quote-role">${escHtml(quote.role)}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="panel-footer-row">
            <div class="quote-controls" id="quote-controls">
              <button type="button" class="icon-btn" data-action="quote-prev" aria-label="Previous quote">${icon("chevron-left")}</button>
              <button type="button" class="icon-btn" data-action="quote-next" aria-label="Next quote">${icon("chevron-right")}</button>
              <span class="t-micro" id="quote-counter" style="color:var(--ink-muted);margin-left:6px">${state.activeQuoteIndex + 1} / ${DATA.testimonials.length}</span>
            </div>
          </div>
        </section>

        <!-- L10b Newsletter -->
        <section class="panel surface-understory has-grain span-4 l10b-letter reveal-panel" id="letter">
          <div class="l10b-inner">
            <h2 class="t-display-2">${escHtml(DATA.copy.letterTitle)}</h2>
            <p class="t-body-sm l10b-body">${escHtml(DATA.copy.letterBody)}</p>
            <div id="letter-form-slot">
              ${savedLetter ? `<div class="letter-success-label">${escHtml(DATA.copy.letterSuccess)}</div>` : `
                <form class="letter-form" id="letter-form" novalidate>
                  <div class="letter-input-wrap">
                    <label for="letter-email" class="sr-only">Email address</label>
                    <input id="letter-email" name="email" type="email" autocomplete="email" class="letter-input" placeholder="name@example.com">
                    <div id="letter-error-slot"></div>
                  </div>
                  <button type="submit" class="btn btn-primary-dark">Join the letter</button>
                </form>
              `}
            </div>
          </div>
        </section>

        ${renderFooter()}
      </div>`;
  }

  /* View 2: Shop (#/shop) */
  function renderFilterGroupsMarkup(shop, prefix = "desk") {
    const catChips = DATA.categories.map(c => {
      const selected = shop.cats.includes(c.id);
      const count = DATA.products.filter(p => p.category === c.id && productMatchesShop(p, shop, "cat")).length;
      return `<button type="button" class="f-chip" data-action="filter-cat" data-val="${c.id}" aria-pressed="${selected}" ${!selected && count === 0 ? "disabled" : ""}>
        ${selected ? icon("check") : ""}<span>${escHtml(c.name)}</span><span class="f-chip-count">${count}</span>
      </button>`;
    }).join("");

    const priceChips = DATA.priceBands.map(b => {
      const selected = shop.prices.includes(b.id);
      const count = DATA.products.filter(p => p.price >= b.min && p.price <= b.max && productMatchesShop(p, shop, "price")).length;
      return `<button type="button" class="f-chip" data-action="filter-multi" data-group="price" data-val="${b.id}" aria-pressed="${selected}" ${!selected && count === 0 ? "disabled" : ""}>
        ${selected ? icon("check") : ""}<span>${escHtml(b.label)}</span><span class="f-chip-count">${count}</span>
      </button>`;
    }).join("");

    const toneChips = DATA.tones.map(t => {
      const selected = shop.tones.includes(t.id);
      const count = DATA.products.filter(p => getProductTones(p).includes(t.id) && productMatchesShop(p, shop, "tone")).length;
      return `<button type="button" class="f-chip" data-action="filter-multi" data-group="tone" data-val="${t.id}" aria-pressed="${selected}" ${!selected && count === 0 ? "disabled" : ""}>
        ${selected ? icon("check") : `<span class="swatch-dot" aria-hidden="true" style="background:${t.hex}"></span>`}<span>${escHtml(t.label)}</span><span class="f-chip-count">${count}</span>
      </button>`;
    }).join("");

    const moodChips = DATA.moods.filter(m => m.id !== "under-40").map(m => {
      const selected = shop.moods.includes(m.id);
      const count = DATA.products.filter(p => p.moods.includes(m.id) && productMatchesShop(p, shop, "mood")).length;
      return `<button type="button" class="f-chip" data-action="filter-multi" data-group="mood" data-val="${m.id}" aria-pressed="${selected}" ${!selected && count === 0 ? "disabled" : ""}>
        ${selected ? icon("check") : ""}<span>${escHtml(m.label)}</span><span class="f-chip-count">${count}</span>
      </button>`;
    }).join("");

    const saleCount = DATA.products.filter(p => p.compareAt !== null && productMatchesShop(p, shop, "sale")).length;
    const stockCount = DATA.products.filter(p => isProductInStock(p) && productMatchesShop(p, shop, "stock")).length;

    return `
      <div class="filter-group" role="group" aria-label="Category (${prefix})">
        <span class="t-micro filter-group-label">Category</span>
        ${catChips}
      </div>
      <div class="filter-group" role="group" aria-label="Price (${prefix})">
        <span class="t-micro filter-group-label">Price</span>
        ${priceChips}
      </div>
      <div class="filter-group" role="group" aria-label="Tone (${prefix})">
        <span class="t-micro filter-group-label">Tone</span>
        ${toneChips}
      </div>
      <div class="filter-group" role="group" aria-label="Mood (${prefix})">
        <span class="t-micro filter-group-label">Mood</span>
        ${moodChips}
      </div>
      <div class="filter-group" role="group" aria-label="Availability (${prefix})">
        <button type="button" class="f-chip" data-action="filter-toggle" data-key="sale" aria-pressed="${shop.sale}" ${!shop.sale && saleCount === 0 ? "disabled" : ""}>
          ${shop.sale ? icon("check") : ""}<span>On sale</span><span class="f-chip-count">${saleCount}</span>
        </button>
        <button type="button" class="f-chip" data-action="filter-toggle" data-key="stock" aria-pressed="${shop.stock}" ${!shop.stock && stockCount === 0 ? "disabled" : ""}>
          ${shop.stock ? icon("check") : ""}<span>In stock only</span><span class="f-chip-count">${stockCount}</span>
        </button>
      </div>`;
  }

  function renderFilterDropdownsMarkup(shop) {
    const groups = [
      {
        id: "cat",
        label: "Category",
        selectedCount: shop.cats.length,
        options: DATA.categories.map(c => ({
          val: c.id,
          label: c.name,
          selected: shop.cats.includes(c.id),
          count: DATA.products.filter(p => p.category === c.id && productMatchesShop(p, shop, "cat")).length,
          action: "filter-cat"
        }))
      },
      {
        id: "price",
        label: "Price",
        selectedCount: shop.prices.length,
        options: DATA.priceBands.map(b => ({
          val: b.id,
          label: b.label,
          selected: shop.prices.includes(b.id),
          count: DATA.products.filter(p => p.price >= b.min && p.price <= b.max && productMatchesShop(p, shop, "price")).length,
          action: "filter-multi"
        }))
      },
      {
        id: "tone",
        label: "Tone",
        selectedCount: shop.tones.length,
        options: DATA.tones.map(t => ({
          val: t.id,
          label: t.label,
          hex: t.hex,
          selected: shop.tones.includes(t.id),
          count: DATA.products.filter(p => getProductTones(p).includes(t.id) && productMatchesShop(p, shop, "tone")).length,
          action: "filter-multi"
        }))
      },
      {
        id: "mood",
        label: "Mood",
        selectedCount: shop.moods.length,
        options: DATA.moods.filter(m => m.id !== "under-40").map(m => ({
          val: m.id,
          label: m.label,
          selected: shop.moods.includes(m.id),
          count: DATA.products.filter(p => p.moods.includes(m.id) && productMatchesShop(p, shop, "mood")).length,
          action: "filter-multi"
        }))
      }
    ];

    const chevronSvg = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>`;
    const checkSvg = `<svg width="10" height="10" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7.5l3 3 6-6.5"/></svg>`;

    return groups.map(g => {
      const isOpen = state.openFilterDropdown === g.id;
      return `
        <div class="filter-dd" data-filter-dd="${g.id}">
          <button
            type="button"
            class="filter-dd-btn${g.selectedCount ? " has-active" : ""}"
            data-action="toggle-filter-dd"
            data-dd-group="${g.id}"
            aria-expanded="${isOpen}"
            aria-haspopup="true"
            aria-controls="dd-menu-${g.id}"
          >
            <span>${escHtml(g.label)}</span>
            ${g.selectedCount ? `<span class="filter-dd-count">${g.selectedCount}</span>` : ""}
            <span class="filter-dd-chevron">${chevronSvg}</span>
          </button>
          <div class="filter-dd-menu" id="dd-menu-${g.id}" role="group" aria-label="${escHtml(g.label)} options"${isOpen ? "" : " hidden"}>
            <div class="filter-dd-list">
              ${g.options.map(opt => `
                <button
                  type="button"
                  class="filter-dd-opt"
                  data-action="${opt.action}"
                  data-group="${g.id}"
                  data-val="${escHtml(opt.val)}"
                  aria-pressed="${opt.selected}"
                  ${!opt.selected && opt.count === 0 ? "disabled" : ""}
                >
                  <span class="filter-dd-box" aria-hidden="true">${opt.selected ? checkSvg : ""}</span>
                  ${opt.hex ? `<span class="swatch-dot" aria-hidden="true" style="background:${opt.hex}"></span>` : ""}
                  <span class="filter-dd-opt-label">${escHtml(opt.label)}</span>
                  <span class="filter-dd-opt-count">${opt.count}</span>
                </button>
              `).join("")}
            </div>
            ${g.selectedCount ? `
              <div class="filter-dd-foot">
                <button type="button" class="filter-dd-clear" data-action="clear-dd-group" data-dd-group="${g.id}">Clear ${escHtml(g.label.toLowerCase())}</button>
              </div>` : ""}
          </div>
        </div>`;
    }).join("");
  }

  function getActiveFilterTokens(shop) {
    const tokens = [];
    for (const cid of shop.cats) {
      const c = getCategoryObj(cid);
      if (c) tokens.push({ group: "cat", val: c.id, label: c.name });
    }
    for (const pid of shop.prices) {
      const b = DATA.priceBands.find(x => x.id === pid);
      if (b) tokens.push({ group: "price", val: b.id, label: b.label });
    }
    for (const tid of shop.tones) {
      const t = getToneObj(tid);
      if (t) tokens.push({ group: "tone", val: t.id, label: t.label });
    }
    for (const mid of shop.moods) {
      const m = DATA.moods.find(x => x.id === mid);
      if (m) tokens.push({ group: "mood", val: m.id, label: m.label });
    }
    if (shop.sale) tokens.push({ group: "sale", val: "1", label: "On sale" });
    if (shop.stock) tokens.push({ group: "stock", val: "1", label: "In stock only" });
    if (shop.q.trim()) tokens.push({ group: "q", val: shop.q.trim(), label: `“${shop.q.trim()}”` });
    return tokens;
  }

  function getShopHeadingTitle(shop) {
    if (shop.cats.length === 1) {
      const c = getCategoryObj(shop.cats[0]);
      if (c) return c.name;
    } else if (shop.cats.length > 1 && shop.cats.length < DATA.categories.length) {
      const names = shop.cats.map(cid => getCategoryObj(cid)?.name).filter(Boolean);
      if (names.length) return names.join(" & ");
    } else if (shop.moods.length === 1 && !shop.cats.length) {
      const m = DATA.moods.find(x => x.id === shop.moods[0]);
      if (m) return m.label;
    } else if (shop.prices.length === 1 && shop.prices[0] === "u40" && !shop.cats.length && !shop.moods.length) {
      return "Under $40";
    }
    return "All pieces";
  }

  function renderShop(params) {
    const shop = getShopStateFromParams(params);
    const filtered = sortProducts(DATA.products.filter(p => productMatchesShop(p, shop)), shop.sort);
    const activeTokens = getActiveFilterTokens(shop);
    const activeCount = activeTokens.length;
    const headingTitle = getShopHeadingTitle(shop);

    const activeRowHtml = activeTokens.length ? `
      <div class="active-filters-row" id="shop-active-row">
        <span class="t-micro" style="color:var(--ink-muted)">Active:</span>
        ${activeTokens.map(tok => `
          <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${tok.group}" data-val="${escHtml(tok.val)}" aria-label="Remove filter ${escHtml(tok.label)}">
            <span>${escHtml(tok.label)}</span>
            <span aria-hidden="true">×</span>
          </button>
        `).join("")}
        <button type="button" class="text-link" data-action="clear-all-filters">Clear all</button>
      </div>` : "";

    const gridContent = filtered.length ? `
      <div class="product-grid product-grid--shop">
        ${filtered.map((p, idx) => renderProductCard(p, { eager: idx === 0 })).join("")}
      </div>` : `
      <div class="empty-state">
        ${icon("empty-rings")}
        <span class="t-h3" style="font-size:1.35rem">Nothing matches all of that.</span>
        <p class="t-body" style="color:var(--ink-muted)">Try removing a filter or clearing everything to browse the full catalog.</p>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
          <button type="button" class="btn btn-primary" data-action="clear-all-filters">Clear all filters</button>
          ${activeTokens.map(tok => `
            <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${tok.group}" data-val="${escHtml(tok.val)}" aria-label="Remove filter ${escHtml(tok.label)}">
              <span>${escHtml(tok.label)}</span><span aria-hidden="true">×</span>
            </button>
          `).join("")}
        </div>
      </div>`;

    return `
      <div class="panel-grid">
        <section class="panel surface-canopy has-grain span-12 shop-header reveal-panel">
          <nav class="breadcrumb t-micro" id="shop-breadcrumb" aria-label="Breadcrumb">
            ${shop.cats.length === 1 && getCategoryObj(shop.cats[0]) ? `<a href="#/">Home</a><span aria-hidden="true">/</span><a href="#/shop">Shop</a><span aria-hidden="true">/</span><span>${escHtml(getCategoryObj(shop.cats[0]).name)}</span>` : `<a href="#/">Home</a><span aria-hidden="true">/</span><span>Shop</span>`}
          </nav>
          <div class="shop-header-row">
            <h1 class="t-display-2" id="shop-heading" tabindex="-1">${escHtml(headingTitle)}</h1>
            <span class="t-body-sm" id="shop-count" aria-live="polite">Showing ${filtered.length} of ${DATA.products.length}</span>
          </div>
        </section>

        <section class="panel surface-paper span-12 shop-toolbar" aria-label="Shop filters and sorting">
          <div class="toolbar-row-a">
            <div class="search-wrap">
              <label for="shop-search" class="sr-only">Search pieces</label>
              <input id="shop-search" type="search" class="search-input" placeholder="Search 24 pieces" value="${escHtml(shop.q)}">
              ${shop.q ? `<button type="button" class="search-clear" data-action="clear-search" aria-label="Clear search">${icon("close")}</button>` : ""}
            </div>
            <div class="filter-dropdowns" id="shop-filter-dropdowns">
              ${renderFilterDropdownsMarkup(shop)}
            </div>
            <div class="toolbar-right">
              <button type="button" class="btn btn-outline mobile-filter-trigger" data-action="open-filter-sheet">
                <span>Filters${activeCount ? ` (${activeCount})` : ""}</span>
              </button>
              <div class="sort-wrap">
                <label for="shop-sort" class="t-micro" style="color:var(--ink-muted)">Sort by</label>
                <select id="shop-sort" class="sort-select">
                  <option value="featured"${shop.sort === "featured" ? " selected" : ""}>Featured</option>
                  <option value="price-asc"${shop.sort === "price-asc" ? " selected" : ""}>Price: low to high</option>
                  <option value="price-desc"${shop.sort === "price-desc" ? " selected" : ""}>Price: high to low</option>
                  <option value="newest"${shop.sort === "newest" ? " selected" : ""}>Newest</option>
                  <option value="rating"${shop.sort === "rating" ? " selected" : ""}>Top rated</option>
                </select>
              </div>
            </div>
          </div>
          ${activeRowHtml}
        </section>

        <section class="panel surface-paper span-12">
          <div class="shop-grid-stage" id="shop-grid-stage">
            ${gridContent}
          </div>
        </section>

        <section class="panel surface-paper span-12 shop-promises reveal-panel" aria-label="Studio assurances">
          <div class="shop-promises-grid">
            ${DATA.shopPromises.map(item => `
              <div class="shop-promise-item">
                <span class="shop-promise-icon" aria-hidden="true">${icon(item.icon)}</span>
                <h2 class="shop-promise-title">${escHtml(item.title)}</h2>
                <p class="shop-promise-copy">${escHtml(item.body)}</p>
              </div>
            `).join("")}
          </div>
        </section>

        ${renderFooter()}
      </div>`;
  }

  /* View 2b: About (#/about) */
  function renderAbout() {
    return `
      <div class="panel-grid">
        <section class="panel surface-paper span-12 about-panel reveal-panel" aria-labelledby="about-heading">
          <h1 id="about-heading" class="sr-only" tabindex="-1">About Archkiln Studio Founders</h1>
          <div class="about-team-grid">
            ${DATA.founders.map(f => `
              <article class="about-member">
                <div class="about-photo-wrap">
                  <img class="about-photo" src="${escHtml(f.image)}" alt="${escHtml(f.alt)}" width="900" height="1200" referrerpolicy="no-referrer" decoding="async">
                </div>
                <div class="about-bio-grid">
                  <div>
                    <h2 class="about-name">${escHtml(f.name)}</h2>
                    <span class="t-micro about-role">${escHtml(f.role)}</span>
                  </div>
                  <p class="about-story">${escHtml(f.story)}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="panel surface-paper span-12 reveal-panel" aria-label="Archkiln craft principles">
          <div class="about-pillars-grid">
            ${DATA.aboutPillars.map(p => `
              <div class="about-pillar-col">
                <span class="about-pillar-num">${escHtml(p.num)}</span>
                <p class="about-pillar-copy">${escHtml(p.text)}</p>
                <div class="about-pillar-media">
                  <img src="${escHtml(p.image)}" alt="${escHtml(p.alt)}" width="600" height="600" loading="lazy" decoding="async">
                </div>
              </div>
            `).join("")}
          </div>
        </section>

        ${renderFooter()}
      </div>`;
  }

  /* View 3: PDP (#/product/:id) */
  function renderPdpAccordionContent(product, tab) {
    if (tab === "details") {
      return `<ul class="detail-list">${product.details.map(d => `<li>${escHtml(d)}</li>`).join("")}</ul>`;
    }
    if (tab === "care") {
      return `<p class="t-body-sm" style="margin-bottom:8px">${escHtml(product.care || product.details[2] || "")}</p><p class="t-body-sm" style="color:var(--ink-muted)">Every piece is made by hand in small batches, so subtle variations are part of each run.</p>`;
    }
    return `<p class="t-body-sm">Standard $6.00, free over $120 · Express $14.00 · Next-day courier $24.00. Returns within 30 days, unused, in the original box.</p>`;
  }

  function renderProductDetail(productId) {
    const product = getProduct(productId);
    if (!product) {
      return renderNotFound("That piece isn't in the kiln. It may have been renamed.", "Back to the shop", "#/shop");
    }

    if (state.pdp.id !== product.id) {
      state.pdp = {
        id: product.id,
        variantKey: (product.variants.find(v => v.stock > 0) || product.variants[0]).key,
        qty: 1,
        crop: "full",
        accordion: "details",
        notifyOpen: false,
        notifyEmail: "",
        notifySent: false
      };
    }

    const cat = getCategoryObj(product.category);
    const selectedVar = getVariant(product, state.pdp.variantKey);
    const photoVar = product.photoShowsAll ? null : getVariant(product, product.photoVariant);
    const showPhotoHint = photoVar && selectedVar.key !== photoVar.key;
    const stockCap = selectedVar.stock > 0 ? Math.min(selectedVar.stock, 10) : 1;
    state.pdp.qty = Math.min(state.pdp.qty, stockCap);

    const cropStyles = {
      full: "transform-origin:50% 50%;transform:scale(1);",
      detail: "transform-origin:50% 45%;transform:scale(1.8);",
      texture: "transform-origin:35% 70%;transform:scale(2.6);"
    };

    const badges = [];
    if (product.isNew) badges.push(`<span class="pill pill--lichen">New</span>`);
    if (product.compareAt !== null) badges.push(`<span class="pill pill--moss">Sale</span>`);
    if (selectedVar.stock > 0 && selectedVar.stock <= 5) badges.push(`<span class="pill pill--paper">Only ${selectedVar.stock} left</span>`);
    else if (selectedVar.stock === 0) badges.push(`<span class="pill pill--forest">Sold out</span>`);

    const lineTotal = selectedVar.price * state.pdp.qty;
    const priceHtml = product.compareAt !== null
      ? `<div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">
          <span class="t-price t-price-pdp" style="color:var(--bark)">${formatMoney(selectedVar.price)}</span>
          <span class="p-card-price-compare" style="font-size:1.125rem">${formatMoney(product.compareAt)}</span>
          <span class="pill pill--sage">Save ${formatFromMoney(product.compareAt - selectedVar.price)}</span>
        </div>`
      : `<div class="t-price t-price-pdp" id="pdp-unit-price">${formatMoney(selectedVar.price)}</div>`;

    const deliveryDate = formatDeliveryDate(6);

    const related = DATA.products
      .filter(p => p.id !== product.id && p.moods.some(m => product.moods.includes(m)))
      .sort((a, b) => a.featured - b.featured);
    if (related.length < 4) {
      for (const p of DATA.products.slice().sort((a, b) => a.featured - b.featured)) {
        if (p.id !== product.id && !related.includes(p)) {
          related.push(p);
          if (related.length === 4) break;
        }
      }
    }
    const pairsWith = related.slice(0, 4);

    const accTabs = [
      { id: "details", label: "Details", keyColor: "var(--sage-2)" },
      { id: "care", label: "Care & making", keyColor: "var(--lichen)" },
      { id: "shipping", label: "Shipping & returns", keyColor: "var(--bark)" }
    ];

    return `
      <div class="panel-grid">
        <section class="panel surface-paper span-12">
          <div class="pdp-grid">
            <div class="pdp-gallery">
              <button type="button" class="pdp-main-btn" data-action="open-zoom" aria-label="Open enlarged view of ${escHtml(product.name)}">
                <div class="img-well pdp-main-well">
                  ${productImgTag(product, { eager: true, extraStyle: cropStyles[state.pdp.crop] })}
                </div>
              </button>
              <div class="pdp-thumbs" role="group" aria-label="Image views">
                ${[
                  { id: "full", label: "Full view", style: cropStyles.full },
                  { id: "detail", label: "Detail", style: cropStyles.detail },
                  { id: "texture", label: "Texture", style: cropStyles.texture }
                ].map(t => `
                  <button type="button" class="pdp-thumb" data-action="pdp-crop" data-crop="${t.id}" aria-pressed="${state.pdp.crop === t.id}" aria-label="${t.label} of ${escHtml(product.name)}">
                    ${productImgTag(product, { altText: "", extraStyle: t.style, compactFallback: true })}
                  </button>
                `).join("")}
              </div>
              ${showPhotoHint ? `<div class="t-micro" style="color:var(--ink-muted)">Photo shows: ${escHtml(photoVar.label)}</div>` : ""}
            </div>

            <div class="pdp-buybox">
              <nav class="breadcrumb t-micro" aria-label="Breadcrumb" style="color:var(--ink-muted)">
                <a href="#/">Home</a><span aria-hidden="true">/</span>
                <a href="#/shop">Shop</a><span aria-hidden="true">/</span>
                <a href="#/shop?cat=${product.category}">${escHtml(cat ? cat.name : product.category)}</a>
              </nav>

              ${badges.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap">${badges.join("")}</div>` : ""}

              <h1 class="pdp-title" tabindex="-1">${escHtml(product.name)}</h1>

              <div class="rating-row">
                ${starsSvg(product.rating)}
                <span class="t-micro">${product.rating.toFixed(1)}</span>
                <span class="t-micro" style="color:var(--ink-muted)">(${product.reviews} reviews)</span>
              </div>

              ${priceHtml}

              <p class="t-body">${escHtml(product.description)}</p>

              <fieldset class="variant-fieldset">
                <legend class="t-label variant-legend" id="pdp-variant-legend">${escHtml(product.axis)}: ${escHtml(selectedVar.label)}</legend>
                <div class="variant-radios">
                  ${product.variants.map(v => {
                    const t = v.tone ? getToneObj(v.tone) : null;
                    const inputId = `var-${product.id}-${v.key}`;
                    const tipId = `tip-${product.id}-${v.key}`;
                    const isSoldOut = v.stock === 0;
                    return `
                      <div class="variant-radio-wrap">
                        <input
                          type="radio"
                          class="variant-radio-input"
                          name="pdp-variant"
                          id="${inputId}"
                          value="${v.key}"
                          ${v.key === selectedVar.key ? "checked" : ""}
                          ${isSoldOut ? `aria-disabled="true" aria-describedby="${tipId}"` : ""}
                        >
                        <label class="variant-radio-label" for="${inputId}">
                          ${t ? `<span class="swatch-dot swatch-dot--lg" aria-hidden="true" style="background:${t.hex}"></span>` : ""}
                          <span>${escHtml(v.label)}</span>
                        </label>
                        ${isSoldOut ? `<span class="tooltip-bubble" role="tooltip" id="${tipId}">${product.category === "ceramics" ? "Sold out. Back after the next firing." : "Sold out. Back in the next small batch."}</span>` : ""}
                      </div>`;
                  }).join("")}
                </div>
              </fieldset>

              ${selectedVar.stock > 0 ? `
                <div class="buy-actions" id="pdp-main-buy-row">
                  <div class="stepper">
                    <button type="button" class="stepper-btn" data-action="pdp-qty-dec" aria-label="Decrease quantity" ${state.pdp.qty <= 1 ? "disabled" : ""}>${icon("minus")}</button>
                    <input type="number" class="stepper-input" id="pdp-qty-input" inputmode="numeric" min="1" max="${stockCap}" value="${state.pdp.qty}" aria-label="Quantity">
                    <button type="button" class="stepper-btn" data-action="pdp-qty-inc" aria-label="Increase quantity" ${state.pdp.qty >= stockCap ? "disabled" : ""}>${icon("plus")}</button>
                  </div>
                  <button type="button" class="btn btn-primary btn-full" id="pdp-add-btn" data-action="pdp-add">
                    Add to bag · ${formatMoney(lineTotal)}
                  </button>
                </div>
                ${state.pdp.qty >= stockCap && selectedVar.stock <= 10 ? `<div class="t-micro" style="color:var(--ink-muted)">Only ${selectedVar.stock} in stock</div>` : ""}
              ` : `
                <div id="pdp-main-buy-row">
                  <button type="button" class="btn btn-outline btn-full" id="pdp-add-btn" data-action="pdp-notify-toggle">
                    Sold out · notify me
                  </button>
                </div>
                ${state.pdp.notifyOpen ? `
                  <form class="notify-box" id="pdp-notify-form" novalidate>
                    <label for="pdp-notify-email" class="t-label">${product.category === "ceramics" ? "Email when back from the kiln" : "Email when back in stock"}</label>
                    <div style="display:flex;gap:8px;flex-wrap:wrap">
                      <input id="pdp-notify-email" type="email" class="field-control" style="flex:1;min-width:180px;height:44px" placeholder="name@example.com" value="${escHtml(state.pdp.notifyEmail)}">
                      <button type="submit" class="btn btn-primary" style="min-height:44px">Notify me</button>
                    </div>
                  </form>
                ` : ""}
              `}

              <div class="delivery-line t-body-sm">
                ${icon("truck")}
                <span>Standard delivery by ${escHtml(deliveryDate)} · free over $120</span>
              </div>

              <div class="tab-stack tab-stack--compact" data-tab-group="pdp">
                ${accTabs.map((t, idx) => {
                  const open = state.pdp.accordion === t.id;
                  const num = String(idx + 1).padStart(2, "0");
                  return `<button type="button" class="stack-tab" data-action="pdp-acc-tab" data-acc-id="${t.id}" aria-expanded="${open}" aria-controls="pdp-acc-card">
                    <span class="ledger-key" style="--key-color:${t.keyColor}" aria-hidden="true"></span>
                    <span class="t-micro ledger-num">${num}</span>
                    <span class="ledger-title">${t.label}</span>
                    <span class="stack-tab-plus">${icon("plus")}</span>
                  </button>${open ? `<div class="event-card" id="pdp-acc-card">${renderPdpAccordionContent(product, state.pdp.accordion)}</div>` : ""}`;
                }).join("")}
              </div>
            </div>
          </div>
        </section>

        <section class="panel surface-paper-2 span-12 reveal-panel">
          <div class="section-head" style="margin-bottom:24px">
            <h2 class="t-display-2">Pairs well with</h2>
          </div>
          <div class="product-grid">
            ${pairsWith.map(p => renderProductCard(p)).join("")}
          </div>
        </section>

        ${renderFooter()}
      </div>

      ${selectedVar.stock > 0 ? `
        <div class="sticky-bottom-bar" id="pdp-sticky-bar" aria-hidden="true">
          <div class="sticky-bar-left">
            <div class="sticky-bar-thumb">${productImgTag(product, { altText: "", compactFallback: true })}</div>
            <div style="min-width:0">
              <div class="sticky-bar-title">${escHtml(product.name)}</div>
              <div class="t-micro" style="color:rgba(238,240,227,.8)">${formatMoney(selectedVar.price)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-primary-dark" style="min-height:44px;padding:0 20px" data-action="pdp-add">Add</button>
        </div>
      ` : ""}`;
  }

  /* View 4: Cart (#/cart) */
  function renderSummaryPanel(totals, { mode = "cart", showMethod = false, promoError = "" } = {}) {
    const shippingLabel = mode === "checkout-pre"
      ? "Calculated at next step"
      : (totals.shipping === 0 ? "Free" : formatMoney(totals.shipping));

    const methodName = totals.shippingMethod.name.toLowerCase();

    return `
      <h2 class="t-h3">Summary</h2>
      <div class="summary-ledger">
        <div class="ledger-row">
          <span class="ledger-label">Subtotal</span>
          <span class="ledger-leader" aria-hidden="true"></span>
          <span class="summary-ledger-val">${formatMoney(totals.subtotal)}</span>
        </div>
        ${totals.discount > 0 ? `
          <div class="ledger-row">
            <span class="ledger-label">Discount (${escHtml(totals.promoCode)})</span>
            <span class="ledger-leader" aria-hidden="true"></span>
            <span class="summary-ledger-val" style="color:var(--lichen)">−${formatMoney(totals.discount)}</span>
          </div>
        ` : ""}
        <div class="ledger-row">
          <span class="ledger-label">${showMethod ? `Shipping (${escHtml(methodName)})` : "Shipping (standard)"}</span>
          <span class="ledger-leader" aria-hidden="true"></span>
          <span class="summary-ledger-val" style="${mode === "checkout-pre" ? "font-size:0.9375rem;font-family:var(--font-sans)" : ""}">${shippingLabel}</span>
        </div>
        <div class="ledger-row">
          <span class="ledger-label">Estimated tax (8%)</span>
          <span class="ledger-leader" aria-hidden="true"></span>
          <span class="summary-ledger-val">${formatMoney(totals.tax)}</span>
        </div>
        <div class="ledger-row ledger-row--total">
          <span class="ledger-label">Total</span>
          <span class="ledger-leader" aria-hidden="true"></span>
          <span class="ledger-val">${formatMoney(totals.total)}</span>
        </div>
      </div>

      ${totals.promoCode ? `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <button type="button" class="pill pill--paper-bordered" style="min-height:36px;padding:0 12px" data-action="remove-promo" aria-label="Remove promo code ${escHtml(totals.promoCode)}">
            <span>${escHtml(totals.promoCode)} · 10% off</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      ` : `
        <form class="promo-form" data-action="apply-promo" novalidate>
          <label for="promo-input-${mode}" class="sr-only">Promo code</label>
          <input id="promo-input-${mode}" name="promo" type="text" class="promo-input" placeholder="Promo code">
          <button type="submit" class="btn btn-outline-dark" style="min-height:48px;padding:0 20px">Apply</button>
        </form>
        ${promoError ? `<div class="t-body-sm" style="color:var(--lichen)">${escHtml(promoError)}</div>` : ""}
      `}

      ${mode === "cart" ? `
        <a href="#/checkout/details" class="btn btn-primary-dark btn-full btn-lg">Checkout · ${formatMoney(totals.total)}</a>
        <p class="t-micro" style="color:rgba(238,240,227,.8);text-align:center">Guest checkout. No account required.</p>
      ` : ""}`;
  }

  function renderCart(promoError = "") {
    const totals = computeTotals("standard", true);
    const totalCount = getCartItemCount();

    if (totals.expanded.length === 0) {
      const picks = DATA.products.slice().sort((a, b) => a.featured - b.featured).slice(0, 4);
      return `
        <div class="panel-grid">
          <section class="panel surface-paper span-12">
            <div class="empty-state">
              ${icon("empty-rings")}
              <span class="t-h3" style="font-size:1.35rem">Your bag is empty, and the kiln is full.</span>
              <h1 class="t-display-2" tabindex="-1">Your bag</h1>
              <p class="t-body" style="color:var(--ink-muted)">Start with the pieces people come back for.</p>
              <a href="#/shop" class="btn btn-primary">Browse the shop</a>
            </div>
            <div class="product-grid" style="margin-top:32px">
              ${picks.map((p, idx) => renderProductCard(p, { eager: idx === 0 })).join("")}
            </div>
          </section>
          ${renderFooter()}
        </div>`;
    }

    const freeMsg = totals.remainingForFree > 0
      ? `You're ${formatMoney(totals.remainingForFree)} away from free standard shipping.`
      : "Free standard shipping unlocked.";

    return `
      <div class="panel-grid">
        <section class="panel surface-paper span-8">
          <div class="section-head" style="margin-bottom:16px">
            <h1 class="t-display-2" tabindex="-1">Your bag</h1>
            <span class="t-micro" style="color:var(--ink-muted)">${totalCount} ${totalCount === 1 ? "item" : "items"}</span>
          </div>

          <div class="cart-lines-list">
            ${totals.expanded.map((item, idx) => {
              const cap = Math.min(item.variant.stock, 10);
              return `
                <div class="cart-line-row" data-line-index="${idx}">
                  <a href="#/product/${item.product.id}" class="cart-line-thumb" aria-label="${escHtml(item.product.name)}">
                    ${productImgTag(item.product, { eager: idx === 0, altText: "" })}
                  </a>
                  <div class="cart-line-info">
                    <a href="#/product/${item.product.id}" class="t-card-title" style="text-decoration:none">${escHtml(item.product.name)}</a>
                    <span class="t-body-sm" style="color:var(--ink-muted)">${escHtml(item.product.axis)}: ${escHtml(item.variant.label)}</span>
                    <span class="t-body-sm" style="color:var(--ink-muted)">${formatMoney(item.variant.price)} each</span>
                    <div style="display:flex;align-items:center;gap:12px;margin-top:6px;flex-wrap:wrap">
                      <div class="stepper">
                        <button type="button" class="stepper-btn" data-action="cart-dec" data-line-index="${idx}" aria-label="Decrease quantity" ${item.line.qty <= 1 ? "disabled" : ""}>${icon("minus")}</button>
                        <input type="number" class="stepper-input" data-action="cart-qty-input" data-line-index="${idx}" inputmode="numeric" min="1" max="${cap}" value="${item.line.qty}" aria-label="Quantity for ${escHtml(item.product.name)}">
                        <button type="button" class="stepper-btn" data-action="cart-inc" data-line-index="${idx}" aria-label="Increase quantity" ${item.line.qty >= cap ? "disabled" : ""}>${icon("plus")}</button>
                      </div>
                      ${item.line.qty >= cap && item.variant.stock <= 10 ? `<span class="t-micro" style="color:var(--ink-muted)">Only ${item.variant.stock} in stock</span>` : ""}
                    </div>
                  </div>
                  <div class="cart-line-actions">
                    <span class="t-price">${formatMoney(item.lineTotal)}</span>
                    <button type="button" class="text-link" data-action="cart-remove" data-line-index="${idx}">Remove</button>
                  </div>
                </div>`;
            }).join("")}
          </div>

          <div class="shipping-progress">
            <span class="t-body-sm">${freeMsg}</span>
            <div class="shipping-track" aria-hidden="true">
              <div class="shipping-fill" style="width:${(totals.freeProgress * 100).toFixed(1)}%"></div>
            </div>
          </div>

          <div style="margin-top:24px">
            <a href="#/shop" class="text-link">Keep shopping</a>
          </div>
        </section>

        <aside class="panel surface-forest surface-dark span-4 summary-panel" id="cart-summary-panel" aria-label="Order summary">
          ${renderSummaryPanel(totals, { mode: "cart", showMethod: false, promoError })}
        </aside>

        ${renderFooter()}
      </div>

      <div class="sticky-bottom-bar is-shown" aria-hidden="false">
        <div class="t-price" style="font-size:1.125rem">Total ${formatMoney(totals.total)}</div>
        <a href="#/checkout/details" class="btn btn-primary-dark" style="min-height:44px;padding:0 20px">Checkout</a>
      </div>`;
  }

  /* Validation rules (§3.9) */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const ZIP_RE = /^\d{5}(-\d{4})?$/;

  function luhnCheck(digits) {
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0;
    let alt = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = parseInt(digits[i], 10);
      if (alt) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      alt = !alt;
    }
    return sum % 10 === 0;
  }

  function detectCardBrand(digits) {
    if (/^3[47]/.test(digits)) return "Amex";
    if (/^4/.test(digits)) return "Visa";
    if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
    return "";
  }

  function formatCardGroups(digits) {
    const isAmex = /^3[47]/.test(digits);
    const maxLen = isAmex ? 15 : 16;
    const d = digits.slice(0, maxLen);
    if (isAmex) {
      const p1 = d.slice(0, 4);
      const p2 = d.slice(4, 10);
      const p3 = d.slice(10, 15);
      return [p1, p2, p3].filter(Boolean).join(" ");
    }
    return d.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function validateField(name, value, ctx = {}) {
    const val = String(value || "").trim();
    switch (name) {
      case "email":
        return EMAIL_RE.test(val) ? "" : "Enter an email like name@example.com.";
      case "firstName":
        return val.length > 0 ? "" : "Enter your first name.";
      case "lastName":
        return val.length > 0 ? "" : "Enter your last name.";
      case "phone": {
        if (!val) return "";
        const digits = val.replace(/\D/g, "");
        return digits.length === 10 ? "" : "Use 10 digits, like 828 555 0142.";
      }
      case "address1":
      case "billAddress1":
        return val.length > 0 ? "" : "Enter a street address.";
      case "city":
      case "billCity":
        return val.length > 0 ? "" : "Enter a city.";
      case "state":
      case "billState":
        return val.length > 0 ? "" : "Choose a state.";
      case "zip":
      case "billZip":
        return ZIP_RE.test(val) ? "" : "ZIP codes have 5 digits, like 28801.";
      case "ccName":
        return val.length > 0 ? "" : "Enter the name printed on the card.";
      case "ccNumber": {
        const digits = val.replace(/\D/g, "");
        return luhnCheck(digits) ? "" : "That card number doesn't look right. Check the digits.";
      }
      case "ccExp": {
        const m = val.match(/^(\d{2})\s*\/\s*(\d{2})$/);
        if (!m) return "Use MM / YY, like 08 / 28.";
        const mm = parseInt(m[1], 10);
        const yy = 2000 + parseInt(m[2], 10);
        if (mm < 1 || mm > 12) return "Use MM / YY, like 08 / 28.";
        const now = new Date();
        const curY = now.getFullYear();
        const curM = now.getMonth() + 1;
        if (yy < curY || (yy === curY && mm < curM)) return "This card has expired. Check the date.";
        return "";
      }
      case "ccCvc": {
        const digits = val.replace(/\D/g, "");
        const isAmex = ctx.brand === "Amex";
        if (isAmex) return digits.length === 4 ? "" : "Enter the 4-digit code on the front.";
        return digits.length === 3 ? "" : "Enter the 3-digit code on the back.";
      }
      default:
        return "";
    }
  }

  function isDetailsValid() {
    const c = state.checkout;
    return !validateField("email", c.email) &&
      !validateField("firstName", c.firstName) &&
      !validateField("lastName", c.lastName) &&
      !validateField("phone", c.phone);
  }

  function isShippingValid() {
    const c = state.checkout;
    return !validateField("address1", c.address1) &&
      !validateField("city", c.city) &&
      !validateField("state", c.state) &&
      !validateField("zip", c.zip);
  }

  /* View 5: Checkout */
  function renderCheckoutStepper(stepIndex) {
    const steps = [
      { idx: 1, label: "1 Details", short: "Details", href: "#/checkout/details" },
      { idx: 2, label: "2 Shipping", short: "Shipping", href: "#/checkout/shipping" },
      { idx: 3, label: "3 Payment", short: "Payment", href: "#/checkout/payment" },
      { idx: 4, label: "4 Done", short: "Done", href: "#/checkout/confirmation" }
    ];
    const currentStep = steps[stepIndex - 1];
    return `
      <nav aria-label="Checkout steps">
        <ol class="stepper-ol" aria-label="Checkout progress">
          ${steps.map(s => {
            if (s.idx < stepIndex && stepIndex < 4) {
              return `<li><a href="${s.href}" class="stepper-seg stepper-seg--done">${icon("check")}<span>${s.label}</span></a></li>`;
            }
            if (s.idx === stepIndex) {
              return `<li><span class="stepper-seg stepper-seg--current" aria-current="step">${s.label}</span></li>`;
            }
            return `<li><span class="stepper-seg stepper-seg--upcoming">${s.label}</span></li>`;
          }).join("")}
        </ol>
        <div class="stepper-compact">
          <span class="t-label">Step ${stepIndex} of 4 · ${currentStep.short}</span>
          <span class="stepper-dots" aria-hidden="true">
            ${steps.map(s => `<span class="stepper-dot ${s.idx < stepIndex ? "is-done" : (s.idx === stepIndex ? "is-current" : "")}"></span>`).join("")}
          </span>
        </div>
      </nav>`;
  }

  function renderField({ id, name, label, type = "text", value = "", autocomplete = "", inputmode = "", placeholder = "", help = "", readonly = false, rightText = "", extraAttr = "" }) {
    return `
      <div class="field" data-field-wrap="${name}">
        <label class="t-label" for="${id}">${escHtml(label)}</label>
        <div class="field-input-wrap">
          <input
            id="${id}"
            name="${name}"
            type="${type}"
            class="field-control"
            value="${escHtml(value)}"
            ${autocomplete ? `autocomplete="${autocomplete}"` : ""}
            ${inputmode ? `inputmode="${inputmode}"` : ""}
            ${placeholder ? `placeholder="${escHtml(placeholder)}"` : ""}
            ${readonly ? "readonly" : ""}
            ${extraAttr}
          >
          <span class="field-right-slot" id="slot-${name}">${rightText ? `<span class="t-micro" style="color:var(--ink-muted)">${escHtml(rightText)}</span>` : ""}</span>
        </div>
        ${help ? `<span class="field-help">${escHtml(help)}</span>` : ""}
        <div id="err-${name}"></div>
      </div>`;
  }

  function renderStateOptions(selectedCode) {
    return `<option value="">Choose a state</option>` + DATA.states.map(s =>
      `<option value="${s.code}"${selectedCode === s.code ? " selected" : ""}>${escHtml(s.name)}</option>`
    ).join("");
  }

  function renderCheckoutSummaryAside(totals, stepIndex) {
    const mode = stepIndex === 1 ? "checkout-pre" : "checkout";
    return `
      <div class="checkout-mobile-summary-toggle span-12">
        <button type="button" class="btn btn-outline btn-full" style="background:var(--forest);color:var(--paper);border-color:var(--forest-line)" data-action="toggle-checkout-summary" aria-expanded="${state.checkoutUi.summaryOpenMobile}">
          ${state.checkoutUi.summaryOpenMobile ? "Hide" : "Show"} order summary · ${formatMoney(totals.total)}
        </button>
      </div>
      <aside class="panel surface-forest surface-dark span-5 summary-panel checkout-summary-desktop ${state.checkoutUi.summaryOpenMobile ? "is-open-mobile" : ""}" aria-label="Order summary">
        <div>
          ${totals.expanded.map(item => `
            <div class="checkout-line-mini">
              <div style="display:flex;align-items:center;gap:12px;min-width:0">
                <div class="checkout-mini-thumb">${productImgTag(item.product, { altText: "", compactFallback: true })}</div>
                <div style="min-width:0">
                  <div class="t-body-sm" style="color:var(--paper);font-weight:500">${escHtml(item.product.name)}</div>
                  <div class="t-micro" style="color:rgba(238,240,227,.75)">${escHtml(item.variant.label)} · × ${item.line.qty}</div>
                </div>
              </div>
              <span class="t-price" style="font-size:1rem">${formatMoney(item.lineTotal)}</span>
            </div>
          `).join("")}
        </div>
        ${renderSummaryPanel(totals, { mode, showMethod: stepIndex >= 2 })}
      </aside>`;
  }

  function renderCheckout(step) {
    if (step !== "confirmation" && state.cart.lines.length === 0) {
      window.location.hash = "#/cart";
      return "";
    }
    if (step === "shipping" && !isDetailsValid()) {
      window.location.hash = "#/checkout/details";
      return "";
    }
    if (step === "payment") {
      if (!isDetailsValid()) {
        window.location.hash = "#/checkout/details";
        return "";
      }
      if (!isShippingValid()) {
        window.location.hash = "#/checkout/shipping";
        return "";
      }
    }
    if (step === "confirmation") {
      if (!state.lastOrder) {
        window.location.hash = "#/";
        return "";
      }
      const ord = state.lastOrder;
      return `
        <div class="panel-grid">
          <section class="panel surface-canopy has-grain span-12 confirm-hero">
            <canvas class="confirm-ring-canvas" id="confirm-ring-canvas" width="172" height="172" aria-hidden="true"></canvas>
            <h1 class="t-display-2" tabindex="-1">Thank you, ${escHtml(ord.firstName)}.</h1>
            <p class="t-body" style="max-width:48ch">Order ${escHtml(ord.orderNumber)} is confirmed. We've sent a receipt to ${escHtml(ord.email)}.</p>
          </section>

          <section class="panel surface-paper span-12">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:32px;align-items:start">
              <div>
                <h2 class="t-h3" style="margin-bottom:16px">Your pieces</h2>
                <div class="cart-lines-list">
                  ${ord.lines.map((item, idx) => `
                    <div class="cart-line-row" style="grid-template-columns:64px 1fr auto">
                      <div class="drawer-thumb">${productImgTag(item.product, { eager: idx === 0, altText: "", compactFallback: true })}</div>
                      <div>
                        <div class="t-card-title">${escHtml(item.product.name)}</div>
                        <div class="t-body-sm" style="color:var(--ink-muted)">${escHtml(item.variant.label)} · × ${item.qty}</div>
                      </div>
                      <span class="t-price">${formatMoney(item.lineTotal)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:20px">
                <div>
                  <h2 class="t-h3" style="margin-bottom:12px">Shipping to</h2>
                  <p class="t-body-sm">${escHtml(ord.firstName)} ${escHtml(ord.lastName)}<br>${escHtml(ord.address1)}${ord.address2 ? `<br>${escHtml(ord.address2)}` : ""}<br>${escHtml(ord.city)}, ${escHtml(ord.state)} ${escHtml(ord.zip)}<br>United States</p>
                  <p class="t-body-sm" style="margin-top:8px;color:var(--ink-muted)">${escHtml(ord.methodName)} · Arrives ${escHtml(ord.arrivalDate)}</p>
                </div>

                <div style="border-top:1px solid var(--line);padding-top:16px;display:flex;flex-direction:column;gap:8px">
                  <div style="display:flex;justify-content:space-between"><span class="t-body-sm">Subtotal</span><span class="t-price">${formatMoney(ord.totals.subtotal)}</span></div>
                  ${ord.totals.discount > 0 ? `<div style="display:flex;justify-content:space-between"><span class="t-body-sm">Discount (${escHtml(ord.totals.promoCode)})</span><span class="t-price">−${formatMoney(ord.totals.discount)}</span></div>` : ""}
                  <div style="display:flex;justify-content:space-between"><span class="t-body-sm">Shipping (${escHtml(ord.methodName)})</span><span class="t-price">${ord.totals.shipping === 0 ? "Free" : formatMoney(ord.totals.shipping)}</span></div>
                  <div style="display:flex;justify-content:space-between"><span class="t-body-sm">Tax (8%)</span><span class="t-price">${formatMoney(ord.totals.tax)}</span></div>
                  <div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><span class="t-label">Total charged</span><span class="t-price" style="font-size:1.5rem">${formatMoney(ord.totals.total)}</span></div>
                </div>

                <div class="notify-box">
                  <h3 class="t-card-title">Save your details for next time?</h3>
                  ${state.checkoutUi.accountSaved ? `<p class="t-body-sm" style="color:var(--success)">Account saved on this device for your next visit.</p>` : `
                    <form id="confirm-account-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end" novalidate>
                      <div class="field" style="flex:1;min-width:180px">
                        <label for="confirm-pw" class="t-label">Create password</label>
                        <input id="confirm-pw" type="password" autocomplete="new-password" class="field-control" style="height:44px" placeholder="At least 8 characters">
                      </div>
                      <button type="submit" class="btn btn-primary" style="min-height:44px">Create account</button>
                      <div id="confirm-pw-err" style="flex-basis:100%"></div>
                    </form>
                  `}
                </div>

                <div>
                  <a href="#/shop" class="btn btn-outline">Back to the shop</a>
                </div>
              </div>
            </div>
          </section>
          ${renderFooter()}
        </div>`;
    }

    const stepNum = step === "details" ? 1 : (step === "shipping" ? 2 : 3);
    const useShippingCost = stepNum >= 2;
    const totals = computeTotals(state.checkout.shippingMethod, useShippingCost);
    const c = state.checkout;

    let formHtml = "";
    if (step === "details") {
      formHtml = `
        <h1 class="t-h3" tabindex="-1" style="margin-bottom:24px">Your details</h1>
        <form id="checkout-details-form" class="field-grid" novalidate>
          ${renderField({
            id: "co-email", name: "email", label: "Email", type: "email",
            value: c.email, autocomplete: "email", placeholder: "name@example.com",
            help: "We'll send your receipt here."
          })}
          <div class="field-pair">
            ${renderField({ id: "co-first", name: "firstName", label: "First name", value: c.firstName, autocomplete: "given-name", placeholder: "Priya" })}
            ${renderField({ id: "co-last", name: "lastName", label: "Last name", value: c.lastName, autocomplete: "family-name", placeholder: "Raman" })}
          </div>
          ${renderField({
            id: "co-phone", name: "phone", label: "Phone (optional, for the courier)", type: "tel",
            value: c.phone, autocomplete: "tel", inputmode: "tel", placeholder: "828 555 0142"
          })}
          <label class="check-row">
            <input type="checkbox" class="check-input" name="letterOptIn" ${c.letterOptIn ? "checked" : ""}>
            <span class="check-box" aria-hidden="true">${icon("check")}</span>
            <span class="t-body-sm">Send me the studio letter twice a month</span>
          </label>
          <div>
            <button type="submit" class="btn btn-primary">Continue to shipping</button>
          </div>
        </form>`;
    } else if (step === "shipping") {
      formHtml = `
        <h1 class="t-h3" tabindex="-1" style="margin-bottom:24px">Shipping</h1>
        <form id="checkout-shipping-form" class="field-grid" novalidate>
          ${renderField({ id: "co-addr1", name: "address1", label: "Address line 1", value: c.address1, autocomplete: "address-line1", placeholder: "41 Haywood Road" })}
          ${renderField({ id: "co-addr2", name: "address2", label: "Address line 2 (optional)", value: c.address2, autocomplete: "address-line2", placeholder: "Suite or apartment" })}
          <div class="field-triple">
            ${renderField({ id: "co-city", name: "city", label: "City", value: c.city, autocomplete: "address-level2", placeholder: "Asheville" })}
            <div class="field" data-field-wrap="state">
              <label class="t-label" for="co-state">State</label>
              <div class="field-input-wrap">
                <select id="co-state" name="state" class="field-control field-control--select" autocomplete="address-level1">
                  ${renderStateOptions(c.state)}
                </select>
                <span class="field-right-slot" id="slot-state" style="right:36px"></span>
              </div>
              <div id="err-state"></div>
            </div>
            ${renderField({ id: "co-zip", name: "zip", label: "ZIP", value: c.zip, autocomplete: "postal-code", inputmode: "numeric", placeholder: "28801" })}
          </div>
          ${renderField({ id: "co-country", name: "country", label: "Country", value: "United States", readonly: true })}

          <fieldset class="variant-fieldset" style="margin-top:8px">
            <legend class="t-label variant-legend">Shipping method</legend>
            <div class="radio-cards">
              ${DATA.shippingMethods.map(m => {
                const isFree = m.freeOverThreshold && totals.net >= DATA.freeShippingThreshold;
                const priceText = isFree ? "Free" : formatMoney(m.price);
                const arrival = formatDeliveryDate(m.maxDays);
                return `
                  <label class="radio-card">
                    <input type="radio" name="shippingMethod" value="${m.id}" ${c.shippingMethod === m.id ? "checked" : ""}>
                    <div>
                      <div style="font-weight:600;font-size:0.9375rem">${escHtml(m.name)}</div>
                      <div class="t-body-sm" style="color:var(--ink-muted)">${escHtml(m.detail)} · Arrives ${escHtml(arrival)}</div>
                    </div>
                    <span class="t-price">${priceText}</span>
                  </label>`;
              }).join("")}
            </div>
          </fieldset>

          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">
            <a href="#/checkout/details" class="btn btn-outline">Back</a>
            <button type="submit" class="btn btn-primary">Continue to payment</button>
          </div>
        </form>`;
    } else {
      formHtml = `
        <h1 class="t-h3" tabindex="-1" style="margin-bottom:20px">Payment</h1>
        <div class="notice-bar t-body-sm">
          Test payment mode: no card is charged. Enter 4242 4242 4242 4242, any future date, and any 3 digits (4 digits for Amex).
        </div>
        <form id="checkout-payment-form" class="field-grid" novalidate>
          ${renderField({ id: "co-cc-name", name: "ccName", label: "Name on card", autocomplete: "cc-name", placeholder: "Priya Raman" })}
          ${renderField({ id: "co-cc-number", name: "ccNumber", label: "Card number", autocomplete: "cc-number", inputmode: "numeric", placeholder: "4242 4242 4242 4242" })}
          <div class="field-pair">
            ${renderField({ id: "co-cc-exp", name: "ccExp", label: "Expiry", autocomplete: "cc-exp", inputmode: "numeric", placeholder: "MM / YY" })}
            ${renderField({ id: "co-cc-cvc", name: "ccCvc", label: "CVC", autocomplete: "cc-csc", inputmode: "numeric", placeholder: "123" })}
          </div>

          <label class="check-row">
            <input type="checkbox" class="check-input" id="co-bill-same" name="billingSame" ${c.billingSame ? "checked" : ""}>
            <span class="check-box" aria-hidden="true">${icon("check")}</span>
            <span class="t-body-sm">Billing address same as shipping</span>
          </label>

          <div id="billing-address-fields" class="field-grid" ${c.billingSame ? "hidden" : ""}>
            ${renderField({ id: "co-b-addr1", name: "billAddress1", label: "Billing address line 1", value: c.billAddress1, autocomplete: "billing address-line1", placeholder: "41 Haywood Road" })}
            ${renderField({ id: "co-b-addr2", name: "billAddress2", label: "Billing address line 2 (optional)", value: c.billAddress2, autocomplete: "billing address-line2", placeholder: "Suite or apartment" })}
            <div class="field-triple">
              ${renderField({ id: "co-b-city", name: "billCity", label: "City", value: c.billCity, autocomplete: "billing address-level2", placeholder: "Asheville" })}
              <div class="field" data-field-wrap="billState">
                <label class="t-label" for="co-b-state">State</label>
                <div class="field-input-wrap">
                  <select id="co-b-state" name="billState" class="field-control field-control--select" autocomplete="billing address-level1">
                    ${renderStateOptions(c.billState)}
                  </select>
                  <span class="field-right-slot" id="slot-billState" style="right:36px"></span>
                </div>
                <div id="err-billState"></div>
              </div>
              ${renderField({ id: "co-b-zip", name: "billZip", label: "ZIP", value: c.billZip, autocomplete: "billing postal-code", inputmode: "numeric", placeholder: "28801" })}
            </div>
          </div>

          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">
            <a href="#/checkout/shipping" class="btn btn-outline">Back</a>
            <button type="submit" class="btn btn-primary" id="place-order-btn" ${state.checkoutUi.placing ? 'aria-busy="true" disabled' : ""}>
              ${state.checkoutUi.placing ? `${icon("spinner")}<span>Placing order…</span>` : `Place order · ${formatMoney(totals.total)}`}
            </button>
          </div>
        </form>`;
    }

    return `
      <div class="panel-grid">
        <section class="panel surface-paper span-7">
          ${renderCheckoutStepper(stepNum)}
          ${formHtml}
        </section>
        ${renderCheckoutSummaryAside(totals, stepNum)}
        ${renderFooter()}
      </div>`;
  }

  /* View 6: 404 */
  function renderNotFound(msg = "That page isn't in the kiln. It may have been moved.", btnLabel = "Back to home", href = "#/") {
    return `
      <div class="panel-grid">
        <section class="panel surface-paper span-12 empty-state">
          ${icon("empty-rings")}
          <span class="t-h3" style="font-size:1.35rem">Nothing here.</span>
          <h1 class="t-display-2" tabindex="-1">404</h1>
          <p class="t-body" style="color:var(--ink-muted)">${escHtml(msg)}</p>
          <a href="${href}" class="btn btn-primary">${escHtml(btnLabel)}</a>
        </section>
        ${renderFooter()}
      </div>`;
  }

  /* Overlay / Dialog management with focus trap */
  let scrollbarWidthCache = null;
  function lockBodyScroll() {
    if (scrollbarWidthCache === null) {
      scrollbarWidthCache = window.innerWidth - document.documentElement.clientWidth;
    }
    document.body.style.overflow = "hidden";
    if (scrollbarWidthCache > 0) {
      document.body.style.paddingRight = `${scrollbarWidthCache}px`;
    }
  }

  function unlockBodyScroll() {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }

  function getFocusable(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null || el.getClientRects().length > 0);
  }

  function trapKeydown(e, container, onEscape) {
    if (e.key === "Escape") {
      e.preventDefault();
      onEscape();
      return;
    }
    if (e.key !== "Tab") return;
    const focusables = getFocusable(container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function syncOpenFilterDropdown() {
    document.querySelectorAll(".filter-dd").forEach(dd => {
      const g = dd.dataset.filterDd;
      const open = state.openFilterDropdown === g;
      const btn = dd.querySelector(".filter-dd-btn");
      const menu = dd.querySelector(".filter-dd-menu");
      if (btn) btn.setAttribute("aria-expanded", String(open));
      if (menu) menu.hidden = !open;
    });
  }

  function closeAllOverlays() {
    state.openFilterDropdown = null;
    if (state.drawerOpen) closeDrawer(false);
    if (state.mobileNavOpen) closeMobileNav(false);
    if (state.filterSheetOpen) closeFilterSheet(false);
    if (state.zoomOpen) closeZoomDialog(false);
  }

  function renderDrawer() {
    const drawer = document.getElementById("drawer");
    if (!drawer) return;
    const totals = computeTotals("standard", true);
    const totalCount = getCartItemCount();
    const freeMsg = totals.remainingForFree > 0
      ? `You're ${formatMoney(totals.remainingForFree)} away from free standard shipping.`
      : "Free standard shipping unlocked.";

    if (totals.expanded.length === 0) {
      drawer.innerHTML = `
        <div class="drawer-head">
          <h2 class="t-h3" id="drawer-title" style="font-size:1.5rem">Your bag (0)</h2>
          <button type="button" class="icon-btn" data-action="close-drawer" aria-label="Close bag">${icon("close")}</button>
        </div>
        <div class="drawer-body" style="justify-content:center;align-items:center;text-align:center">
          <p class="t-h3" style="font-size:1.5rem">Nothing in here yet.</p>
          <a href="#/shop" class="btn btn-primary" data-action="close-drawer-nav">Browse the shop</a>
        </div>`;
      return;
    }

    drawer.innerHTML = `
      <div class="drawer-head">
        <h2 class="t-h3" id="drawer-title" style="font-size:1.5rem">Your bag (${totalCount})</h2>
        <button type="button" class="icon-btn" data-action="close-drawer" aria-label="Close bag">${icon("close")}</button>
      </div>
      <div class="shipping-progress" style="margin-top:0">
        <span class="t-body-sm">${freeMsg}</span>
        <div class="shipping-track" aria-hidden="true">
          <div class="shipping-fill" style="width:${(totals.freeProgress * 100).toFixed(1)}%"></div>
        </div>
      </div>
      <div class="drawer-body">
        ${totals.expanded.map((item, idx) => {
          const cap = Math.min(item.variant.stock, 10);
          return `
            <div class="drawer-line">
              <div class="drawer-thumb">${productImgTag(item.product, { altText: "", compactFallback: true })}</div>
              <div style="min-width:0;display:flex;flex-direction:column;gap:4px">
                <a href="#/product/${item.product.id}" class="t-card-title" style="font-size:1rem;text-decoration:none" data-action="close-drawer-nav">${escHtml(item.product.name)}</a>
                <span class="t-micro" style="color:var(--ink-muted)">${escHtml(item.variant.label)}</span>
                <div class="stepper stepper--compact" style="margin-top:4px">
                  <button type="button" class="stepper-btn" data-action="drawer-dec" data-line-index="${idx}" aria-label="Decrease quantity" ${item.line.qty <= 1 ? "disabled" : ""}>${icon("minus")}</button>
                  <input type="number" class="stepper-input" data-action="drawer-qty-input" data-line-index="${idx}" inputmode="numeric" min="1" max="${cap}" value="${item.line.qty}" aria-label="Quantity for ${escHtml(item.product.name)}">
                  <button type="button" class="stepper-btn" data-action="drawer-inc" data-line-index="${idx}" aria-label="Increase quantity" ${item.line.qty >= cap ? "disabled" : ""}>${icon("plus")}</button>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
                <span class="t-price" style="font-size:1rem">${formatMoney(item.lineTotal)}</span>
                <button type="button" class="icon-btn" style="width:32px;height:32px;min-width:32px;min-height:32px;border:0" data-action="drawer-remove" data-line-index="${idx}" aria-label="Remove ${escHtml(item.product.name)}">${icon("close")}</button>
              </div>
            </div>`;
        }).join("")}
      </div>
      <div class="drawer-foot">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <span class="t-body-sm">Subtotal</span>
          <span class="t-price" style="font-size:1.375rem">${formatMoney(totals.subtotal)}</span>
        </div>
        <span class="t-micro" style="color:var(--ink-muted)">Shipping and tax calculated at checkout.</span>
        <div class="drawer-btns">
          <a href="#/cart" class="btn btn-outline" data-action="close-drawer-nav">View bag</a>
          <a href="#/checkout/details" class="btn btn-primary" data-action="close-drawer-nav">Checkout</a>
        </div>
      </div>`;
  }

  function openDrawer() {
    closeAllOverlays();
    state.lastFocusEl = document.activeElement;
    state.drawerOpen = true;
    const backdrop = document.getElementById("backdrop");
    const drawer = document.getElementById("drawer");
    const bagBtn = document.getElementById("header-bag-btn");
    if (bagBtn) bagBtn.setAttribute("aria-expanded", "true");
    renderDrawer();
    backdrop.hidden = false;
    drawer.hidden = false;
    drawer.classList.remove("is-closing");
    lockBodyScroll();
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      const firstBtn = drawer.querySelector("button, a");
      if (firstBtn) firstBtn.focus();
    });
  }

  function closeDrawer(restoreFocus = true) {
    if (!state.drawerOpen) return;
    state.drawerOpen = false;
    const backdrop = document.getElementById("backdrop");
    const drawer = document.getElementById("drawer");
    const bagBtn = document.getElementById("header-bag-btn");
    if (bagBtn) bagBtn.setAttribute("aria-expanded", "false");
    backdrop.classList.remove("is-open");
    drawer.classList.add("is-closing");
    drawer.classList.remove("is-open");
    unlockBodyScroll();
    setTimeout(() => {
      if (!state.drawerOpen) {
        drawer.hidden = true;
        drawer.classList.remove("is-closing");
        if (!state.mobileNavOpen && !state.filterSheetOpen) backdrop.hidden = true;
      }
    }, prefersReducedMotion() ? 0 : 260);
    if (restoreFocus && state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  function openMobileNav() {
    closeAllOverlays();
    state.lastFocusEl = document.activeElement;
    state.mobileNavOpen = true;
    const backdrop = document.getElementById("backdrop");
    const nav = document.getElementById("mobile-nav");
    nav.innerHTML = `
      <div class="drawer-head">
        <span id="mobile-nav-title" class="sr-only">Navigation menu</span>
        ${logoMarkup("header", false)}
        <button type="button" class="icon-btn icon-btn--dark" data-action="close-mobile-nav" aria-label="Close menu">${icon("close")}</button>
      </div>
      <nav class="mobile-nav-list" aria-label="Mobile menu">
        <a href="#/shop" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">01</span><span>Shop all</span></a>
        <a href="#/shop?cat=ceramics" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">02</span><span>Ceramics</span></a>
        <a href="#/shop?cat=candles" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">03</span><span>Candles</span></a>
        <a href="#/shop?cat=textiles" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">04</span><span>Textiles</span></a>
        <a href="#/shop?cat=paper" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">05</span><span>Paper</span></a>
        <a href="#/about" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">06</span><span>About</span></a>
      </nav>`;
    backdrop.hidden = false;
    nav.hidden = false;
    lockBodyScroll();
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      nav.classList.add("is-open");
      const first = nav.querySelector("button, a");
      if (first) first.focus();
    });
  }

  function closeMobileNav(restoreFocus = true) {
    if (!state.mobileNavOpen) return;
    state.mobileNavOpen = false;
    const backdrop = document.getElementById("backdrop");
    const nav = document.getElementById("mobile-nav");
    backdrop.classList.remove("is-open");
    nav.classList.remove("is-open");
    unlockBodyScroll();
    setTimeout(() => {
      if (!state.mobileNavOpen) {
        nav.hidden = true;
        if (!state.drawerOpen && !state.filterSheetOpen) backdrop.hidden = true;
      }
    }, prefersReducedMotion() ? 0 : 260);
    if (restoreFocus && state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  function renderFilterSheet() {
    const sheet = document.getElementById("filter-sheet");
    if (!sheet) return;
    const shop = getShopStateFromParams(parseHash().params);
    const count = DATA.products.filter(p => productMatchesShop(p, shop)).length;
    sheet.innerHTML = `
      <div class="sheet-grab" aria-hidden="true"></div>
      <div class="drawer-head">
        <h2 class="t-h3" id="filter-sheet-title" style="font-size:1.35rem">Filters</h2>
        <button type="button" class="icon-btn" data-action="close-filter-sheet" aria-label="Close filters">${icon("close")}</button>
      </div>
      <div class="filter-sheet-body">
        ${renderFilterGroupsMarkup(shop, "sheet")}
      </div>
      <div class="filter-sheet-foot" style="display:flex;gap:10px;align-items:center">
        <button type="button" class="btn btn-outline" data-action="clear-all-filters">Clear all</button>
        <button type="button" class="btn btn-primary btn-full" data-action="close-filter-sheet">Show ${count} ${count === 1 ? "piece" : "pieces"}</button>
      </div>`;
  }

  function openFilterSheet() {
    closeAllOverlays();
    state.lastFocusEl = document.activeElement;
    state.filterSheetOpen = true;
    const backdrop = document.getElementById("backdrop");
    const sheet = document.getElementById("filter-sheet");
    renderFilterSheet();
    backdrop.hidden = false;
    sheet.hidden = false;
    lockBodyScroll();
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      sheet.classList.add("is-open");
      const first = sheet.querySelector("button");
      if (first) first.focus();
    });
  }

  function closeFilterSheet(restoreFocus = true) {
    if (!state.filterSheetOpen) return;
    state.filterSheetOpen = false;
    const backdrop = document.getElementById("backdrop");
    const sheet = document.getElementById("filter-sheet");
    backdrop.classList.remove("is-open");
    sheet.classList.remove("is-open");
    unlockBodyScroll();
    setTimeout(() => {
      if (!state.filterSheetOpen) {
        sheet.hidden = true;
        if (!state.drawerOpen && !state.mobileNavOpen) backdrop.hidden = true;
      }
    }, prefersReducedMotion() ? 0 : 260);
    if (restoreFocus && state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  function renderZoomStage() {
    const img = document.getElementById("zoom-img");
    if (!img) return;
    const { scale, x, y } = state.zoomState;
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }

  function openZoomDialog(product) {
    closeAllOverlays();
    state.lastFocusEl = document.activeElement;
    state.zoomOpen = true;
    state.zoomState = { scale: 2, x: 0, y: 0 };
    const dlg = document.getElementById("zoom-dialog");
    dlg.innerHTML = `
      <div class="zoom-bar">
        <span id="zoom-title" class="t-label">${escHtml(product.name)} · Zoom view</span>
        <div class="zoom-controls">
          <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="0" data-dy="48" aria-label="Pan up">↑</button>
          <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="0" data-dy="-48" aria-label="Pan down">↓</button>
          <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="48" data-dy="0" aria-label="Pan left">←</button>
          <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="-48" data-dy="0" aria-label="Pan right">→</button>
          <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-out" aria-label="Zoom out">${icon("minus")}</button>
          <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-in" aria-label="Zoom in">${icon("plus")}</button>
          <button type="button" class="icon-btn icon-btn--dark" data-action="close-zoom" aria-label="Close zoom">${icon("close")}</button>
        </div>
      </div>
      <div class="zoom-stage">
        <img id="zoom-img" src="https://www.gstatic.com/aistudio/starter-apps/assets/ecommerce-storefront/${escHtml(product.image)}" alt="${escHtml(product.alt)}" width="800" height="1000" data-fallback-name="${escHtml(product.name)}">
      </div>`;
    dlg.hidden = false;
    lockBodyScroll();
    renderZoomStage();
    const closeBtn = dlg.querySelector('[data-action="close-zoom"]');
    if (closeBtn) closeBtn.focus();
  }

  function closeZoomDialog(restoreFocus = true) {
    if (!state.zoomOpen) return;
    state.zoomOpen = false;
    const dlg = document.getElementById("zoom-dialog");
    dlg.hidden = true;
    dlg.innerHTML = "";
    unlockBodyScroll();
    if (restoreFocus && state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  /* Poster Masthead Fit (§4.6) */
  function initMast() {
    const mast = document.querySelector("[data-mast]");
    if (!mast) return () => {};
    const title = mast.querySelector(".l1-mast-title");
    const lines = Array.from(mast.querySelectorAll(".l1-mast-line"));
    if (!title || lines.length < 2) return () => {};

    let cancelled = false;
    let rafId = 0;
    let lastW = 0;
    const measureCanvas = document.createElement("canvas");
    const mCtx = measureCanvas.getContext("2d");

    const fit = () => {
      if (cancelled) return;
      const W = mast.clientWidth;
      if (!W) return;
      lastW = W;

      const antonLoaded = document.fonts && document.fonts.check ? document.fonts.check("400 100px Anton") : false;
      const resolvedFamily = antonLoaded
        ? '"Anton", sans-serif'
        : '"Impact", "Haettenschweiler", "Arial Narrow Bold", "Arial Narrow", sans-serif';

      let maxLine = 0;
      if (mCtx) {
        mCtx.font = `400 100px ${resolvedFamily}`;
        lines.forEach(line => {
          const txt = (line.textContent || "").trim().toUpperCase();
          const w = mCtx.measureText(txt).width + Math.max(0, txt.length - 1) * 1.0;
          if (w > maxLine) maxLine = w;
        });
      }
      if (!maxLine) {
        mast.style.setProperty("--mast-fs", "100px");
        title.style.fontSize = "100px";
        lines.forEach(line => {
          const w = line.getBoundingClientRect().width;
          if (w > maxLine) maxLine = w;
        });
      }
      if (!maxLine) return;

      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      let fs = Math.max(56, Math.min(384, (100 * 0.86 * W) / maxLine));
      if (vw >= 1024) {
        const maxMastH = Math.min(0.56 * vh, 520);
        fs = Math.min(fs, maxMastH / 1.92);
        fs = Math.max(56, fs);
      }
      mast.style.setProperty("--mast-fs", `${fs}px`);
      title.style.fontSize = `${fs}px`;

      let cap = fs * 0.86;
      let fA = fs * 0.96;
      let fD = fs * 0.20;
      if (mCtx) {
        mCtx.font = `400 ${fs}px ${resolvedFamily}`;
        const m = mCtx.measureText("AFTER");
        if (m.actualBoundingBoxAscent) cap = m.actualBoundingBoxAscent;
        if (m.fontBoundingBoxAscent) fA = m.fontBoundingBoxAscent;
        if (typeof m.fontBoundingBoxDescent === "number") fD = m.fontBoundingBoxDescent;
      }

      const lhPx = 0.96 * fs;
      const baseline1 = (lhPx - (fA + fD)) / 2 + fA;
      const baseline2 = lhPx + (lhPx - (fA + fD)) / 2 + fA;
      const capTop1 = baseline1 - cap;
      const capTop2 = baseline2 - cap;

      const headlineBoxW = maxLine * (fs / 100);
      const minTop = capTop1 + 0.55 * cap;
      const maxBottom = capTop2 + 0.55 * cap;
      const maxH = Math.max(20, maxBottom - minTop);
      let width = Math.min(0.52 * headlineBoxW, 660);
      let height = width * (768 / 1376);
      if (height > maxH) {
        height = maxH;
        width = height * (1376 / 768);
      }
      const top = (minTop + maxBottom) / 2 - height / 2;
      const left = (W - width) / 2;

      mast.style.setProperty("--cap", `${cap}px`);
      mast.style.setProperty("--photo-top", `${top}px`);
      mast.style.setProperty("--photo-left", `${left}px`);
      mast.style.setProperty("--photo-w", `${width}px`);

      if (mast.classList.contains("is-pending")) {
        mast.classList.remove("is-pending");
        requestAnimationFrame(() => {
          if (!cancelled) mast.classList.add("is-ready");
        });
      }
    };

    const waitFonts = (document.fonts && document.fonts.load)
      ? Promise.race([
          document.fonts.load("400 100px Anton").catch(() => {}),
          new Promise(res => setTimeout(res, 700))
        ])
      : new Promise(res => setTimeout(res, 100));

    waitFonts.then(() => {
      if (!cancelled) fit();
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) fit();
      });
    }

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        const curW = mast.clientWidth;
        if (Math.abs(curW - lastW) < 1) return;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(fit);
      });
      ro.observe(mast);
    }

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
    };
  }

  /* Canvas Hero Ring (§5.4) & Confirmation Ring */
  let ringCleanup = null;
  function initCanvasRing(canvasId, { fixedRadius = null, interactive = true } = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let curOffX = 0;
    let curOffY = 0;
    let pointerActive = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 160;
      height = rect.height || 160;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    const drawFrame = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const reduced = prefersReducedMotion();
      const baseR = fixedRadius !== null
        ? fixedRadius
        : Math.max(70, Math.min(190, 0.2 * Math.min(width, height)));
      const breath = reduced ? 1 : 1 + 0.01 * (1 - Math.cos((now / 8000) * Math.PI * 2));
      const r = baseR * breath;

      const cx = width * 0.5;
      let cy = fixedRadius !== null ? height * 0.5 : height * 0.38;
      if (fixedRadius === null) {
        const l1Content = canvas.parentElement && canvas.parentElement.querySelector(".l1-content");
        if (l1Content) {
          const cyMin = baseR + 20;
          const cyMax = l1Content.offsetTop - baseR - 24;
          cy = cyMax >= cyMin ? Math.max(cyMin, Math.min(height * 0.38, cyMax)) : cyMax;
        }
      }

      if (interactive && !reduced && pointerActive) {
        const targetX = Math.max(-8, Math.min(8, (pointerX - cx) * 0.03));
        const targetY = Math.max(-8, Math.min(8, (pointerY - cy) * 0.03));
        curOffX += (targetX - curOffX) * 0.08;
        curOffY += (targetY - curOffY) * 0.08;
      } else {
        curOffX += (0 - curOffX) * 0.08;
        curOffY += (0 - curOffY) * 0.08;
      }

      const x = cx + curOffX;
      const y = cy + curOffY;

      const innerGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
      innerGrad.addColorStop(0, "rgba(211, 219, 158, .10)");
      innerGrad.addColorStop(1, "rgba(211, 219, 158, 0)");
      ctx.fillStyle = innerGrad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      const scales = [1, 0.86, 0.73, 0.61, 0.50, 0.39, 0.28];
      const t = reduced ? 0 : now / 1000;
      const pts = 120;
      for (let i = 0; i < 7; i++) {
        const ri = r * scales[i];
        const phi = i * 0.9;
        ctx.beginPath();
        for (let k = 0; k < pts; k++) {
          const theta = (k / pts) * Math.PI * 2;
          const rad = ri * (1 + 0.012 * Math.sin(3 * theta + phi + t * 0.05) + 0.007 * Math.sin(5 * theta + 2 * phi));
          const px = x + Math.cos(theta) * rad;
          const py = y + Math.sin(theta) * rad;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.lineWidth = i === 0 ? 2 : 1;
        ctx.strokeStyle = `rgba(238, 240, 227, ${(0.9 - i * 0.08).toFixed(2)})`;
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(238, 240, 227, .85)";
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(238, 240, 227, .35)";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(-0.35) * (0.92 * r), y + Math.sin(-0.35) * (0.92 * r));
      ctx.stroke();
    };

    const tick = (now) => {
      rafId = 0;
      if (!visible || document.hidden || prefersReducedMotion()) return;
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion()) {
        drawFrame(0);
        return;
      }
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion()) drawFrame(0);
    });
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) startLoop();
      else stopLoop();
    }, { threshold: 0.05 });
    io.observe(canvas);

    let ptrRaf = 0;
    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      if (ptrRaf) return;
      ptrRaf = requestAnimationFrame(() => {
        ptrRaf = 0;
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = true;
      });
    };
    const onPointerLeave = () => { pointerActive = false; };
    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const panel = canvas.parentElement;
    if (interactive && panel) {
      panel.addEventListener("pointermove", onPointerMove, { passive: true });
      panel.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }
    document.addEventListener("visibilitychange", onVisChange);

    if (prefersReducedMotion()) drawFrame(0);
    else startLoop();

    return () => {
      stopLoop();
      if (ptrRaf) cancelAnimationFrame(ptrRaf);
      ro.disconnect();
      io.disconnect();
      if (interactive && panel) {
        panel.removeEventListener("pointermove", onPointerMove);
        panel.removeEventListener("pointerleave", onPointerLeave);
      }
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }

  /* Observers: reveal, L7 count-up, PDP sticky bar */
  let activeObservers = [];
  function disconnectObservers() {
    for (const obs of activeObservers) obs.disconnect();
    activeObservers = [];
  }

  function setupObservers(route) {
    disconnectObservers();

    const panels = Array.from(document.querySelectorAll(".reveal-panel"));
    if (!prefersReducedMotion() && panels.length) {
      const vh = window.innerHeight || 900;
      const toObserve = [];
      for (const p of panels) {
        const rect = p.getBoundingClientRect();
        if (rect.top < vh * 0.92) {
          p.classList.add("is-visible");
        } else {
          p.classList.add("is-hidden");
          toObserve.push(p);
        }
      }
      if (toObserve.length) {
        const ioReveal = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.remove("is-hidden");
              entry.target.classList.add("is-visible");
              ioReveal.unobserve(entry.target);
            }
          }
        }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
        toObserve.forEach(p => ioReveal.observe(p));
        activeObservers.push(ioReveal);
      }
    }

    const l7 = document.getElementById("l7-panel");
    if (l7 && !prefersReducedMotion()) {
      let counted = false;
      const runCountUp = () => {
        if (counted) return;
        counted = true;
        const els = Array.from(l7.querySelectorAll(".count-num"));
        const start = performance.now();
        const dur = 1200;
        const formatVal = (el, t) => {
          const type = el.dataset.countType;
          const target = Number(el.dataset.target);
          const v = target * t;
          if (type === "pad3") return String(Math.round(v)).padStart(3, "0");
          if (type === "temp") return `${Math.round(v).toLocaleString("en-US")}°C`;
          if (type === "int") return Math.round(v).toLocaleString("en-US");
          if (type === "dec1") return v.toFixed(1);
          return String(Math.round(v));
        };
        const step = (now) => {
          const raw = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - raw, 3);
          for (const el of els) el.textContent = formatVal(el, eased);
          if (raw < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      const ioStats = new IntersectionObserver((entries) => {
        if (entries[0] && entries[0].isIntersecting) {
          runCountUp();
          ioStats.disconnect();
        }
      }, { threshold: 0.25 });
      ioStats.observe(l7);
      activeObservers.push(ioStats);
    }

    if (route.path.startsWith("/product/")) {
      const addRow = document.getElementById("pdp-main-buy-row");
      const stickyBar = document.getElementById("pdp-sticky-bar");
      const footer = document.querySelector(".site-footer");
      if (addRow && stickyBar) {
        let addOut = false;
        let footerIn = false;
        const syncSticky = () => {
          const show = addOut && !footerIn;
          stickyBar.classList.toggle("is-shown", show);
          stickyBar.setAttribute("aria-hidden", String(!show));
        };
        const ioAdd = new IntersectionObserver((entries) => {
          const e = entries[0];
          if (!e) return;
          addOut = !e.isIntersecting && e.boundingClientRect.top < 120;
          syncSticky();
        }, { threshold: 0 });
        ioAdd.observe(addRow);
        activeObservers.push(ioAdd);

        if (footer) {
          const ioFoot = new IntersectionObserver((entries) => {
            footerIn = entries[0] ? entries[0].isIntersecting : false;
            syncSticky();
          }, { threshold: 0 });
          ioFoot.observe(footer);
          activeObservers.push(ioFoot);
        }
      }
    }
  }

  /* Route rendering & title */
  function getRouteTitle(route) {
    if (route.path === "/") return "Archkiln — Objects for the hour after sunset";
    if (route.path === "/shop") return "Shop · Archkiln";
    if (route.path === "/about") return "About · Archkiln";
    if (route.path.startsWith("/product/")) {
      const id = route.path.slice("/product/".length);
      const p = getProduct(id);
      return p ? `${p.name} · Archkiln` : "Not found · Archkiln";
    }
    if (route.path === "/cart") return "Your bag · Archkiln";
    if (route.path === "/checkout/details") return "Checkout · Details · Archkiln";
    if (route.path === "/checkout/shipping") return "Checkout · Shipping · Archkiln";
    if (route.path === "/checkout/payment") return "Checkout · Payment · Archkiln";
    if (route.path === "/checkout/confirmation") return "Order confirmed · Archkiln";
    return "Not found · Archkiln";
  }

  function renderViewHtml(route) {
    if (route.path === "/" || route.path === "") return renderLanding();
    if (route.path === "/shop") return renderShop(route.params);
    if (route.path === "/about") return renderAbout();
    if (route.path.startsWith("/product/")) return renderProductDetail(route.path.slice("/product/".length));
    if (route.path === "/cart") return renderCart();
    if (route.path === "/checkout/details") return renderCheckout("details");
    if (route.path === "/checkout/shipping") return renderCheckout("shipping");
    if (route.path === "/checkout/payment") return renderCheckout("payment");
    if (route.path === "/checkout/confirmation") return renderCheckout("confirmation");
    return renderNotFound();
  }

  function renderCartDynamic(promoError = "") {
    const totals = computeTotals("standard", true);
    if (totals.expanded.length === 0) {
      renderCurrentRoute({ preserveFocus: true });
      return;
    }
    const summaryEl = document.getElementById("cart-summary-panel");
    if (summaryEl) summaryEl.innerHTML = renderSummaryPanel(totals, { mode: "cart", showMethod: false, promoError });
    const rows = document.querySelectorAll(".cart-line-row");
    rows.forEach((row, idx) => {
      const item = totals.expanded[idx];
      if (!item) return;
      const priceEl = row.querySelector(".cart-line-actions .t-price");
      if (priceEl) priceEl.textContent = formatMoney(item.lineTotal);
      const dec = row.querySelector('[data-action="cart-dec"]');
      const inc = row.querySelector('[data-action="cart-inc"]');
      const inp = row.querySelector('[data-action="cart-qty-input"]');
      const cap = Math.min(item.variant.stock, 10);
      if (dec) dec.disabled = item.line.qty <= 1;
      if (inc) inc.disabled = item.line.qty >= cap;
      if (inp) inp.value = String(item.line.qty);
    });
    const progressEl = document.querySelector(".shipping-progress");
    if (progressEl) {
      const freeMsg = totals.remainingForFree > 0
        ? `You're ${formatMoney(totals.remainingForFree)} away from free standard shipping.`
        : "Free standard shipping unlocked.";
      const span = progressEl.querySelector("span");
      const fill = progressEl.querySelector(".shipping-fill");
      if (span) span.textContent = freeMsg;
      if (fill) fill.style.width = `${(totals.freeProgress * 100).toFixed(1)}%`;
    }
    const stickyPrice = document.querySelector(".sticky-bottom-bar .t-price");
    if (stickyPrice) stickyPrice.textContent = `Total ${formatMoney(totals.total)}`;
    const headCount = document.querySelector("section .section-head .t-micro");
    const totalCount = getCartItemCount();
    if (headCount) headCount.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
  }

  let lastRoutePath = "";
  let activeTransition = null;
  function renderCurrentRoute({ preserveFocus = false } = {}) {
    const route = parseHash();
    const main = document.getElementById("main");
    if (!main) return;

    document.body.classList.toggle("route-shop", route.path === "/shop");
    document.body.classList.toggle("route-product", route.path.startsWith("/product/"));

    renderHeader(route);

    const html = renderViewHtml(route);
    if (!html) return; // guard redirected

    if (ringCleanup) {
      ringCleanup();
      ringCleanup = null;
    }

    const doSwap = () => {
      main.innerHTML = html;
      if (!preserveFocus) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      main.querySelectorAll("img").forEach(img => {
        if (img.complete && img.naturalWidth === 0) applyImgFallback(img);
      });
      if (route.path === "/") {
        ringCleanup = initMast();
      } else if (route.path === "/checkout/confirmation") {
        ringCleanup = initCanvasRing("confirm-ring-canvas", { fixedRadius: 80, interactive: false });
      }
      setupObservers(route);
      if (state.scrollTargetAfterRender) {
        const targetId = state.scrollTargetAfterRender;
        state.scrollTargetAfterRender = null;
        requestAnimationFrame(() => {
          const targetEl = document.getElementById(targetId);
          if (targetEl) targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        });
      }
    };

    const routeChanged = lastRoutePath !== route.path;
    lastRoutePath = route.path;

    if (activeTransition && typeof activeTransition.skipTransition === "function") {
      try { activeTransition.skipTransition(); } catch (_) {}
      activeTransition = null;
    }

    if (routeChanged && !preserveFocus && document.startViewTransition && !prefersReducedMotion()) {
      activeTransition = document.startViewTransition(doSwap);
      activeTransition.finished.finally(() => { activeTransition = null; }).catch(() => {});
    } else {
      doSwap();
    }

    const title = getRouteTitle(route);
    document.title = title;

    if (!preserveFocus) {
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => {
        const h1 = main.querySelector("h1");
        if (h1) h1.focus({ preventScroll: true });
      });
      announce(title);
    }
  }

  /* Shop incremental filter update */
  let searchDebounce = null;
  function updateShopFromState(nextShop, { animateGrid = true } = {}) {
    const nextHash = shopStateToHash(nextShop);
    try {
      history.replaceState(null, "", nextHash);
    } catch (_) {
      window.location.hash = nextHash;
    }
    const route = parseHash();
    renderHeader(route);

    const filtered = sortProducts(DATA.products.filter(p => productMatchesShop(p, nextShop)), nextShop.sort);
    const activeTokens = getActiveFilterTokens(nextShop);

    const headingTitle = getShopHeadingTitle(nextShop);

    const h1 = document.getElementById("shop-heading");
    const breadcrumbEl = document.getElementById("shop-breadcrumb");
    const countEl = document.getElementById("shop-count");
    const dropdownsEl = document.getElementById("shop-filter-dropdowns");
    const stageEl = document.getElementById("shop-grid-stage");
    const toolbarEl = document.querySelector(".shop-toolbar");
    const mobileBtn = document.querySelector(".mobile-filter-trigger span");

    if (h1) h1.textContent = headingTitle;
    if (breadcrumbEl) {
      const singleCat = nextShop.cats.length === 1 ? getCategoryObj(nextShop.cats[0]) : null;
      breadcrumbEl.innerHTML = singleCat
        ? `<a href="#/">Home</a><span aria-hidden="true">/</span><a href="#/shop">Shop</a><span aria-hidden="true">/</span><span>${escHtml(singleCat.name)}</span>`
        : `<a href="#/">Home</a><span aria-hidden="true">/</span><span>Shop</span>`;
    }
    if (countEl) countEl.textContent = `Showing ${filtered.length} of ${DATA.products.length}`;
    if (mobileBtn) mobileBtn.textContent = `Filters${activeTokens.length ? ` (${activeTokens.length})` : ""}`;
    if (dropdownsEl) dropdownsEl.innerHTML = renderFilterDropdownsMarkup(nextShop);
    if (state.filterSheetOpen) renderFilterSheet();

    if (toolbarEl) {
      const existingActive = document.getElementById("shop-active-row");
      if (activeTokens.length) {
        const html = `
          <div class="active-filters-row" id="shop-active-row">
            <span class="t-micro" style="color:var(--ink-muted)">Active:</span>
            ${activeTokens.map(tok => `
              <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${tok.group}" data-val="${escHtml(tok.val)}" aria-label="Remove filter ${escHtml(tok.label)}">
                <span>${escHtml(tok.label)}</span><span aria-hidden="true">×</span>
              </button>
            `).join("")}
            <button type="button" class="text-link" data-action="clear-all-filters">Clear all</button>
          </div>`;
        if (existingActive) existingActive.outerHTML = html;
        else toolbarEl.insertAdjacentHTML("beforeend", html);
      } else if (existingActive) {
        existingActive.remove();
      }
    }

    if (stageEl) {
      const paintGrid = () => {
        stageEl.classList.remove("is-filtering");
        stageEl.innerHTML = filtered.length ? `
          <div class="product-grid product-grid--shop">
            ${filtered.map((p, idx) => renderProductCard(p, { eager: idx === 0 })).join("")}
          </div>` : `
          <div class="empty-state">
            ${icon("empty-rings")}
            <span class="t-h3" style="font-size:1.35rem">Nothing matches all of that.</span>
            <p class="t-body" style="color:var(--ink-muted)">Try removing a filter or clearing everything to browse the full catalog.</p>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
              <button type="button" class="btn btn-primary" data-action="clear-all-filters">Clear all filters</button>
              ${activeTokens.map(tok => `
                <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${tok.group}" data-val="${escHtml(tok.val)}" aria-label="Remove filter ${escHtml(tok.label)}">
                  <span>${escHtml(tok.label)}</span><span aria-hidden="true">×</span>
                </button>
              `).join("")}
            </div>
          </div>`;
        if (!prefersReducedMotion()) {
          stageEl.classList.add("is-entering");
          stageEl.querySelectorAll(".p-card").forEach((card, idx) => {
            if (idx < 12) card.style.animationDelay = `${idx * 30}ms`;
          });
          setTimeout(() => stageEl.classList.remove("is-entering"), 600);
        }
      };

      if (animateGrid && !prefersReducedMotion()) {
        stageEl.classList.add("is-filtering");
        setTimeout(paintGrid, 120);
      } else {
        paintGrid();
      }
    }
  }

  /* Form field UI feedback helper */
  function setFieldValidationUi(inputEl, errorMsg) {
    if (!inputEl) return;
    const name = inputEl.name;
    const errBox = document.getElementById(`err-${name}`);
    const slot = document.getElementById(`slot-${name}`);
    if (errorMsg) {
      inputEl.setAttribute("aria-invalid", "true");
      if (errBox) {
        errBox.id = `err-${name}`;
        errBox.className = "field-error";
        errBox.innerHTML = `${icon("error")}<span>${escHtml(errorMsg)}</span>`;
        inputEl.setAttribute("aria-describedby", `err-${name}`);
      }
      if (slot && name !== "ccNumber") slot.innerHTML = "";
    } else {
      inputEl.removeAttribute("aria-invalid");
      if (errBox) {
        errBox.className = "";
        errBox.innerHTML = "";
      }
      inputEl.removeAttribute("aria-describedby");
      if (slot && String(inputEl.value || "").trim().length > 0 && name !== "ccNumber") {
        slot.innerHTML = `<span style="color:var(--success)">${icon("check")}</span>`;
      } else if (slot && name !== "ccNumber") {
        slot.innerHTML = "";
      }
    }
  }

  /* Delegated event listeners */
  document.addEventListener("click", (e) => {
    const scrollTrigger = e.target.closest("[data-scroll]");
    if (scrollTrigger) {
      e.preventDefault();
      const targetId = scrollTrigger.dataset.scroll;
      if (parseHash().path === "/") {
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      } else {
        state.scrollTargetAfterRender = targetId;
        window.location.hash = "#/";
      }
      return;
    }

    if (state.openFilterDropdown && !e.target.closest(".filter-dd")) {
      state.openFilterDropdown = null;
      syncOpenFilterDropdown();
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) {
      if (state.quickAddVariantProductId && !e.target.closest("[data-variant-sheet]")) {
        state.quickAddVariantProductId = null;
        renderCurrentRoute({ preserveFocus: true });
      }
      return;
    }

    const action = actionEl.dataset.action;

    switch (action) {
      case "open-drawer":
        openDrawer();
        break;
      case "close-drawer":
        closeDrawer(true);
        break;
      case "close-drawer-nav":
        closeDrawer(false);
        break;
      case "open-mobile-nav":
        openMobileNav();
        break;
      case "close-mobile-nav":
        closeMobileNav(true);
        break;
      case "close-mobile-nav-link":
        closeMobileNav(false);
        break;
      case "open-filter-sheet":
        openFilterSheet();
        break;
      case "close-filter-sheet":
        closeFilterSheet(true);
        break;
      case "close-zoom":
        closeZoomDialog(true);
        break;
      case "open-zoom": {
        const id = parseHash().path.slice("/product/".length);
        const p = getProduct(id);
        if (p) openZoomDialog(p);
        break;
      }
      case "zoom-in":
        state.zoomState.scale = Math.min(4, state.zoomState.scale + 0.5);
        renderZoomStage();
        break;
      case "zoom-out":
        state.zoomState.scale = Math.max(1, state.zoomState.scale - 0.5);
        renderZoomStage();
        break;
      case "zoom-pan":
        state.zoomState.x += Number(actionEl.dataset.dx || 0);
        state.zoomState.y += Number(actionEl.dataset.dy || 0);
        renderZoomStage();
        break;
      case "l2-variant": {
        const key = actionEl.dataset.variantKey;
        state.l2VariantKey = key;
        const p = getProduct("kh-09");
        const v = getVariant(p, key);
        const priceEl = document.getElementById("l2-price");
        const addBtn = document.getElementById("l2-add-btn");
        document.querySelectorAll('[data-action="l2-variant"]').forEach(btn => {
          btn.setAttribute("aria-pressed", String(btn.dataset.variantKey === key));
        });
        if (priceEl && v) priceEl.textContent = formatMoney(v.price);
        if (addBtn && v) {
          addBtn.dataset.variantKey = v.key;
          addBtn.textContent = `Add to bag · ${formatMoney(v.price)}`;
        }
        break;
      }
      case "l2-add":
        addToCart(actionEl.dataset.productId, actionEl.dataset.variantKey, 1, { openDrawerOnAdd: true });
        break;
      case "l5-tab": {
        const catId = actionEl.dataset.catId;
        if (catId === state.activeCategoryTab) return;
        state.activeCategoryTab = catId;
        document.querySelectorAll('[data-action="l5-tab"]').forEach(btn => {
          btn.setAttribute("aria-expanded", String(btn.dataset.catId === catId));
        });
        const card = document.getElementById("l5-event-card");
        if (card) {
          actionEl.after(card);
          if (prefersReducedMotion()) {
            card.innerHTML = renderCategoryEventCard(catId);
          } else {
            card.classList.add("is-swapping");
            setTimeout(() => {
              card.innerHTML = renderCategoryEventCard(catId);
              card.classList.remove("is-swapping");
            }, 140);
          }
        }
        break;
      }
      case "pdp-acc-tab": {
        const accId = actionEl.dataset.accId;
        state.pdp.accordion = accId;
        document.querySelectorAll('[data-action="pdp-acc-tab"]').forEach(btn => {
          btn.setAttribute("aria-expanded", String(btn.dataset.accId === accId));
        });
        const card = document.getElementById("pdp-acc-card");
        const p = getProduct(state.pdp.id);
        if (card && p) {
          actionEl.after(card);
          card.innerHTML = renderPdpAccordionContent(p, accId);
        }
        break;
      }
      case "quote-prev":
      case "quote-next": {
        const dir = action === "quote-next" ? 1 : -1;
        state.activeQuoteIndex = (state.activeQuoteIndex + dir + DATA.testimonials.length) % DATA.testimonials.length;
        const stage = document.getElementById("l9-quote-stage");
        const counter = document.getElementById("quote-counter");
        const q = DATA.testimonials[state.activeQuoteIndex];
        const updateQuoteDom = () => {
          if (stage) {
            stage.innerHTML = `
              <p class="t-quote quote-text">${escHtml(q.quote)}</p>
              <div class="quote-attr">
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                  <rect x="0.5" y="0.5" width="31" height="31" rx="2" fill="#C8D3B3" stroke="#1B2A1F" stroke-width="1"/>
                  <text x="16" y="20" text-anchor="middle" fill="#1B2A1F" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="600">${escHtml(q.initials)}</text>
                </svg>
                <div>
                  <div class="quote-name">${escHtml(q.name)}</div>
                  <div class="quote-role">${escHtml(q.role)}</div>
                </div>
              </div>`;
          }
          if (counter) counter.textContent = `${state.activeQuoteIndex + 1} / ${DATA.testimonials.length}`;
        };
        if (stage && !prefersReducedMotion()) {
          stage.classList.add("is-fading");
          setTimeout(() => {
            updateQuoteDom();
            stage.classList.remove("is-fading");
          }, 160);
        } else {
          updateQuoteDom();
        }
        break;
      }
      case "quick-add": {
        const pid = actionEl.dataset.productId;
        const p = getProduct(pid);
        if (!p) return;
        if (p.variants.length === 1) {
          const ok = addToCart(p.id, p.variants[0].key, 1);
          if (ok && !prefersReducedMotion()) {
            actionEl.innerHTML = icon("check");
            setTimeout(() => {
              if (document.body.contains(actionEl)) actionEl.innerHTML = icon("plus");
            }, 1200);
          }
        } else {
          state.quickAddVariantProductId = state.quickAddVariantProductId === pid ? null : pid;
          const card = actionEl.closest(".p-card");
          if (card) {
            card.outerHTML = renderProductCard(p);
            if (state.quickAddVariantProductId) {
              const firstChip = document.querySelector(`[data-variant-sheet="${pid}"] .variant-mini-chip:not(:disabled)`);
              if (firstChip) firstChip.focus();
            }
          }
        }
        break;
      }
      case "close-variant-sheet": {
        const pid = state.quickAddVariantProductId;
        state.quickAddVariantProductId = null;
        const sheet = actionEl.closest("[data-variant-sheet]");
        const card = sheet && sheet.closest(".p-card");
        const p = pid && getProduct(pid);
        if (card && p) {
          card.outerHTML = renderProductCard(p);
          const qa = document.querySelector(`.quick-add-btn[data-product-id="${pid}"]`);
          if (qa) qa.focus();
        }
        break;
      }
      case "pick-quick-variant": {
        const pid = actionEl.dataset.productId;
        const vkey = actionEl.dataset.variantKey;
        const p = getProduct(pid);
        state.quickAddVariantProductId = null;
        const card = actionEl.closest(".p-card");
        if (card && p) card.outerHTML = renderProductCard(p);
        addToCart(pid, vkey, 1);
        const qa = document.querySelector(`.quick-add-btn[data-product-id="${pid}"]`);
        if (qa) qa.focus();
        break;
      }
      case "toggle-filter-dd": {
        const group = actionEl.dataset.ddGroup;
        state.openFilterDropdown = state.openFilterDropdown === group ? null : group;
        syncOpenFilterDropdown();
        break;
      }
      case "clear-dd-group": {
        const group = actionEl.dataset.ddGroup;
        const shop = getShopStateFromParams(parseHash().params);
        if (group === "cat") shop.cats = [];
        else if (group === "price") shop.prices = [];
        else if (group === "tone") shop.tones = [];
        else if (group === "mood") shop.moods = [];
        updateShopFromState(shop);
        const btn = document.querySelector(`.filter-dd-btn[data-dd-group="${group}"]`);
        if (btn) btn.focus();
        break;
      }
      case "filter-cat": {
        const shop = getShopStateFromParams(parseHash().params);
        const val = actionEl.dataset.val;
        const inDd = Boolean(actionEl.closest(".filter-dd-menu"));
        const idx = shop.cats.indexOf(val);
        if (idx >= 0) shop.cats.splice(idx, 1);
        else shop.cats.push(val);
        updateShopFromState(shop);
        if (inDd) {
          const nextOpt = document.querySelector(`.filter-dd-opt[data-group="cat"][data-val="${val}"]`);
          if (nextOpt && !nextOpt.disabled) nextOpt.focus();
        }
        break;
      }
      case "filter-multi": {
        const shop = getShopStateFromParams(parseHash().params);
        const groupMap = { price: "prices", tone: "tones", mood: "moods" };
        const group = actionEl.dataset.group;
        const key = groupMap[group];
        const val = actionEl.dataset.val;
        if (!key) return;
        const inDd = Boolean(actionEl.closest(".filter-dd-menu"));
        const idx = shop[key].indexOf(val);
        if (idx >= 0) shop[key].splice(idx, 1);
        else shop[key].push(val);
        updateShopFromState(shop);
        if (inDd) {
          const nextOpt = document.querySelector(`.filter-dd-opt[data-group="${group}"][data-val="${val}"]`);
          if (nextOpt && !nextOpt.disabled) nextOpt.focus();
        }
        break;
      }
      case "filter-toggle": {
        const shop = getShopStateFromParams(parseHash().params);
        const key = actionEl.dataset.key;
        shop[key] = !shop[key];
        updateShopFromState(shop);
        break;
      }
      case "remove-active-filter": {
        const shop = getShopStateFromParams(parseHash().params);
        const group = actionEl.dataset.group;
        const val = actionEl.dataset.val;
        if (group === "cat") shop.cats = shop.cats.filter(x => x !== val);
        else if (group === "price") shop.prices = shop.prices.filter(x => x !== val);
        else if (group === "tone") shop.tones = shop.tones.filter(x => x !== val);
        else if (group === "mood") shop.moods = shop.moods.filter(x => x !== val);
        else if (group === "sale") shop.sale = false;
        else if (group === "stock") shop.stock = false;
        else if (group === "q") {
          shop.q = "";
          const searchInp = document.getElementById("shop-search");
          if (searchInp) searchInp.value = "";
        }
        updateShopFromState(shop);
        break;
      }
      case "clear-all-filters": {
        const shop = getShopStateFromParams(parseHash().params);
        shop.cats = [];
        shop.moods = [];
        shop.prices = [];
        shop.tones = [];
        shop.sale = false;
        shop.stock = false;
        shop.q = "";
        const searchInp = document.getElementById("shop-search");
        if (searchInp) searchInp.value = "";
        updateShopFromState(shop);
        break;
      }
      case "clear-search": {
        const shop = getShopStateFromParams(parseHash().params);
        shop.q = "";
        const searchInp = document.getElementById("shop-search");
        if (searchInp) searchInp.value = "";
        updateShopFromState(shop);
        break;
      }
      case "pdp-crop":
        state.pdp.crop = actionEl.dataset.crop;
        renderCurrentRoute({ preserveFocus: true });
        break;
      case "pdp-qty-dec":
        state.pdp.qty = Math.max(1, state.pdp.qty - 1);
        renderCurrentRoute({ preserveFocus: true });
        break;
      case "pdp-qty-inc": {
        const p = getProduct(state.pdp.id);
        const v = getVariant(p, state.pdp.variantKey);
        const cap = v ? Math.min(v.stock, 10) : 1;
        state.pdp.qty = Math.min(cap, state.pdp.qty + 1);
        renderCurrentRoute({ preserveFocus: true });
        break;
      }
      case "pdp-add":
        addToCart(state.pdp.id, state.pdp.variantKey, state.pdp.qty, { openDrawerOnAdd: true });
        break;
      case "pdp-notify-toggle":
        state.pdp.notifyOpen = !state.pdp.notifyOpen;
        renderCurrentRoute({ preserveFocus: true });
        break;
      case "cart-dec":
      case "drawer-dec": {
        const idx = Number(actionEl.dataset.lineIndex);
        if (state.cart.lines[idx]) setLineQty(idx, state.cart.lines[idx].qty - 1);
        break;
      }
      case "cart-inc":
      case "drawer-inc": {
        const idx = Number(actionEl.dataset.lineIndex);
        if (state.cart.lines[idx]) setLineQty(idx, state.cart.lines[idx].qty + 1);
        break;
      }
      case "cart-remove":
        removeLineAt(Number(actionEl.dataset.lineIndex), true);
        break;
      case "drawer-remove":
        removeLineAt(Number(actionEl.dataset.lineIndex), false);
        break;
      case "remove-promo":
        state.cart.promo = null;
        saveCartToStorage();
        renderCurrentRoute({ preserveFocus: true });
        break;
      case "toggle-checkout-summary":
        state.checkoutUi.summaryOpenMobile = !state.checkoutUi.summaryOpenMobile;
        renderCurrentRoute({ preserveFocus: true });
        break;
      case "care-toast":
        showToast("Care instructions are listed under Care & making on every piece's page.");
        break;
      case "footer-shipping-toast":
        showToast("Standard $6.00, free over $120 · Express $14.00 · Next-day courier $24.00. Returns within 30 days, unused, in the original box.");
        break;
      case "legal-toast":
        showToast("Privacy & Terms: Orders are stored locally in your browser; no personal data is shared with third parties.");
        break;
      case "venn-pick": {
        const key = actionEl.dataset.venn;
        state.activeVenn = state.activeVenn === key ? null : key;
        document.querySelectorAll(".venn-group").forEach(g => {
          g.setAttribute("aria-pressed", String(g.dataset.venn === state.activeVenn));
        });
        const cap = document.getElementById("venn-caption");
        if (cap) cap.textContent = state.activeVenn ? DATA.copy.vennCaptions[state.activeVenn] : DATA.copy.vennDefault;
        break;
      }
    }
  });

  /* Backdrop click closes overlays */
  document.getElementById("backdrop").addEventListener("click", () => {
    closeAllOverlays();
  });

  /* Input & change delegation */
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "shop-search") {
      clearTimeout(searchDebounce);
      const val = t.value;
      searchDebounce = setTimeout(() => {
        const shop = getShopStateFromParams(parseHash().params);
        shop.q = val;
        updateShopFromState(shop);
      }, 200);
      return;
    }

    if (t.name === "ccNumber") {
      const prevPos = t.selectionStart || 0;
      const digitsBefore = t.value.slice(0, prevPos).replace(/\D/g, "").length;
      const rawDigits = t.value.replace(/\D/g, "");
      const brand = detectCardBrand(rawDigits);
      const formatted = formatCardGroups(rawDigits);
      t.value = formatted;

      let newPos = 0;
      let seen = 0;
      while (newPos < formatted.length && seen < digitsBefore) {
        if (/\d/.test(formatted[newPos])) seen++;
        newPos++;
      }
      if (t.setSelectionRange) t.setSelectionRange(newPos, newPos);

      const slot = document.getElementById("slot-ccNumber");
      if (slot) slot.innerHTML = brand ? `<span class="t-micro" style="color:var(--ink-muted)">${brand}</span>` : "";

      if (t.getAttribute("aria-invalid") === "true") {
        setFieldValidationUi(t, validateField("ccNumber", t.value));
      }
      return;
    }

    if (t.name === "ccExp") {
      const digits = t.value.replace(/\D/g, "").slice(0, 4);
      if (digits.length >= 3) t.value = `${digits.slice(0, 2)} / ${digits.slice(2)}`;
      else if (digits.length === 2 && e.inputType !== "deleteContentBackward") t.value = `${digits} / `;
      else t.value = digits;
      if (t.getAttribute("aria-invalid") === "true") {
        setFieldValidationUi(t, validateField("ccExp", t.value));
      }
      return;
    }

    if (t.name === "ccCvc") {
      const ccNum = document.getElementById("co-cc-number");
      const brand = ccNum ? detectCardBrand(ccNum.value.replace(/\D/g, "")) : "";
      const maxCvc = brand === "Amex" ? 4 : 3;
      t.value = t.value.replace(/\D/g, "").slice(0, maxCvc);
      if (t.getAttribute("aria-invalid") === "true") {
        setFieldValidationUi(t, validateField("ccCvc", t.value, { brand }));
      }
      return;
    }

    if (t.closest("#checkout-details-form, #checkout-shipping-form, #checkout-payment-form")) {
      if (t.name in state.checkout && t.type !== "checkbox" && !t.name.startsWith("cc")) {
        state.checkout[t.name] = t.value;
        saveCheckoutToStorage();
      }
      if (t.getAttribute("aria-invalid") === "true") {
        setFieldValidationUi(t, validateField(t.name, t.value));
      }
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "shop-sort") {
      const shop = getShopStateFromParams(parseHash().params);
      shop.sort = t.value;
      updateShopFromState(shop);
      return;
    }
    if (t.name === "pdp-variant") {
      state.pdp.variantKey = t.value;
      state.pdp.qty = 1;
      state.pdp.notifyOpen = false;
      renderCurrentRoute({ preserveFocus: true });
      const radio = document.querySelector(`input[name="pdp-variant"][value="${t.value}"]`);
      if (radio) radio.focus();
      return;
    }
    if (t.name === "shippingMethod") {
      const form = document.getElementById("checkout-shipping-form");
      if (form) {
        for (const fn of ["address1", "address2", "city", "state", "zip"]) {
          if (form.elements[fn]) state.checkout[fn] = form.elements[fn].value;
        }
      }
      state.checkout.shippingMethod = t.value;
      saveCheckoutToStorage();
      const totals = computeTotals(state.checkout.shippingMethod, true);
      const desktopSummary = document.querySelector(".checkout-summary-desktop");
      const toggleBtn = document.querySelector('[data-action="toggle-checkout-summary"]');
      if (toggleBtn) toggleBtn.textContent = `${state.checkoutUi.summaryOpenMobile ? "Hide" : "Show"} order summary · ${formatMoney(totals.total)}`;
      if (desktopSummary) {
        const linesHtml = totals.expanded.map(item => `
            <div class="checkout-line-mini">
              <div style="display:flex;align-items:center;gap:12px;min-width:0">
                <div class="checkout-mini-thumb">${productImgTag(item.product, { altText: "", compactFallback: true })}</div>
                <div style="min-width:0">
                  <div class="t-body-sm" style="color:var(--paper);font-weight:500">${escHtml(item.product.name)}</div>
                  <div class="t-micro" style="color:rgba(238,240,227,.75)">${escHtml(item.variant.label)} · × ${item.line.qty}</div>
                </div>
              </div>
              <span class="t-price" style="font-size:1rem">${formatMoney(item.lineTotal)}</span>
            </div>`).join("");
        desktopSummary.innerHTML = `<div>${linesHtml}</div>${renderSummaryPanel(totals, { mode: "checkout", showMethod: true })}`;
      }
      return;
    }
    if (t.name === "letterOptIn") {
      state.checkout.letterOptIn = t.checked;
      saveCheckoutToStorage();
      return;
    }
    if (t.id === "co-bill-same") {
      state.checkout.billingSame = t.checked;
      saveCheckoutToStorage();
      const box = document.getElementById("billing-address-fields");
      if (box) box.hidden = t.checked;
      return;
    }
    if (t.tagName === "SELECT" && (t.name === "state" || t.name === "billState")) {
      state.checkout[t.name] = t.value;
      saveCheckoutToStorage();
      setFieldValidationUi(t, validateField(t.name, t.value));
    }
  });

  /* Blur validation (§3.9: validate on blur and submit, never while typing) */
  document.addEventListener("focusout", (e) => {
    const t = e.target;
    if (t.id === "pdp-qty-input") {
      const p = getProduct(state.pdp.id);
      const v = getVariant(p, state.pdp.variantKey);
      const cap = v ? Math.min(v.stock, 10) : 1;
      const val = parseInt(t.value, 10);
      state.pdp.qty = Number.isFinite(val) ? Math.max(1, Math.min(cap, val)) : 1;
      renderCurrentRoute({ preserveFocus: true });
      return;
    }
    if (t.dataset.action === "cart-qty-input" || t.dataset.action === "drawer-qty-input") {
      const idx = Number(t.dataset.lineIndex);
      const val = parseInt(t.value, 10);
      setLineQty(idx, Number.isFinite(val) ? val : 1);
      return;
    }
    if (t.id === "letter-email") {
      const errSlot = document.getElementById("letter-error-slot");
      const v = t.value.trim();
      let msg = "";
      if (!v) msg = "Enter your email so we can write to you.";
      else if (!EMAIL_RE.test(v)) msg = "That email looks incomplete. Check for an @ and a domain.";
      if (msg) {
        t.setAttribute("aria-invalid", "true");
        if (errSlot) errSlot.innerHTML = `<div class="letter-error" id="letter-err">${icon("error")}<span>${escHtml(msg)}</span></div>`;
        t.setAttribute("aria-describedby", "letter-err");
      } else {
        t.removeAttribute("aria-invalid");
        t.removeAttribute("aria-describedby");
        if (errSlot) errSlot.innerHTML = "";
      }
      return;
    }
    if (t.closest("#checkout-details-form, #checkout-shipping-form, #checkout-payment-form") && t.name && !t.readOnly && t.type !== "checkbox" && t.type !== "radio") {
      const ccNum = document.getElementById("co-cc-number");
      const brand = ccNum ? detectCardBrand(ccNum.value.replace(/\D/g, "")) : "";
      if (t.name in state.checkout && !t.name.startsWith("cc")) {
        state.checkout[t.name] = t.value;
        saveCheckoutToStorage();
      }
      setFieldValidationUi(t, validateField(t.name, t.value, { brand }));
    }
  });

  /* Form submissions */
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (form.id === "letter-form") {
      e.preventDefault();
      const inp = document.getElementById("letter-email");
      const errSlot = document.getElementById("letter-error-slot");
      const v = inp ? inp.value.trim() : "";
      let msg = "";
      if (!v) msg = "Enter your email so we can write to you.";
      else if (!EMAIL_RE.test(v)) msg = "That email looks incomplete. Check for an @ and a domain.";
      if (msg) {
        inp.setAttribute("aria-invalid", "true");
        if (errSlot) errSlot.innerHTML = `<div class="letter-error" id="letter-err">${icon("error")}<span>${escHtml(msg)}</span></div>`;
        inp.setAttribute("aria-describedby", "letter-err");
        inp.focus();
        announce(msg);
      } else {
        storageSet(LETTER_KEY, v);
        const slot = document.getElementById("letter-form-slot");
        if (slot) slot.innerHTML = `<div class="letter-success-label">${escHtml(DATA.copy.letterSuccess)}</div>`;
        announce(DATA.copy.letterSuccess);
      }
      return;
    }

    if (form.dataset.action === "apply-promo") {
      e.preventDefault();
      const inp = form.querySelector('input[name="promo"]');
      const code = (inp ? inp.value : "").trim().toUpperCase();
      if (DATA.promoCodes[code]) {
        state.cart.promo = code;
        saveCartToStorage();
        renderCurrentRoute({ preserveFocus: true });
        showToast(`${code} applied.`);
      } else {
        const msg = "That promo code wasn't recognized. Check the spelling and try again.";
        if (parseHash().path === "/cart") {
          renderCartDynamic(msg);
        } else {
          showToast(msg);
        }
      }
      return;
    }

    if (form.id === "pdp-notify-form") {
      e.preventDefault();
      const inp = document.getElementById("pdp-notify-email");
      const val = inp ? inp.value.trim() : "";
      if (!EMAIL_RE.test(val)) {
        showToast("Enter an email like name@example.com.");
        if (inp) inp.focus();
        return;
      }
      const pdpProd = getProduct(state.pdp.id);
      state.pdp.notifyOpen = false;
      renderCurrentRoute({ preserveFocus: true });
      showToast(pdpProd && pdpProd.category === "ceramics"
        ? `We'll write to ${val} after the next firing.`
        : `We'll write to ${val} when it's back in stock.`);
      return;
    }

    if (form.id === "confirm-account-form") {
      e.preventDefault();
      const pw = document.getElementById("confirm-pw");
      const err = document.getElementById("confirm-pw-err");
      if (!pw || pw.value.trim().length < 8) {
        if (pw) {
          pw.setAttribute("aria-invalid", "true");
          pw.setAttribute("aria-describedby", "confirm-pw-err");
          pw.focus();
        }
        if (err) err.innerHTML = `<div class="field-error">${icon("error")}<span>Password must be at least 8 characters.</span></div>`;
        return;
      }
      state.checkoutUi.accountSaved = true;
      renderCurrentRoute({ preserveFocus: true });
      showToast("Account saved on this device.");
      return;
    }

    if (form.id === "checkout-details-form") {
      e.preventDefault();
      const fields = ["email", "firstName", "lastName", "phone"];
      let firstInvalid = null;
      let errCount = 0;
      for (const name of fields) {
        const el = form.elements[name];
        if (!el) continue;
        state.checkout[name] = el.value;
        const msg = validateField(name, el.value);
        setFieldValidationUi(el, msg);
        if (msg) {
          errCount++;
          if (!firstInvalid) firstInvalid = el;
        }
      }
      saveCheckoutToStorage();
      if (errCount > 0) {
        announce(`${errCount} ${errCount === 1 ? "field needs" : "fields need"} attention`);
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      window.location.hash = "#/checkout/shipping";
      return;
    }

    if (form.id === "checkout-shipping-form") {
      e.preventDefault();
      const fields = ["address1", "city", "state", "zip"];
      state.checkout.address2 = form.elements.address2 ? form.elements.address2.value : "";
      let firstInvalid = null;
      let errCount = 0;
      for (const name of fields) {
        const el = form.elements[name];
        if (!el) continue;
        state.checkout[name] = el.value;
        const msg = validateField(name, el.value);
        setFieldValidationUi(el, msg);
        if (msg) {
          errCount++;
          if (!firstInvalid) firstInvalid = el;
        }
      }
      saveCheckoutToStorage();
      if (errCount > 0) {
        announce(`${errCount} ${errCount === 1 ? "field needs" : "fields need"} attention`);
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      window.location.hash = "#/checkout/payment";
      return;
    }

    if (form.id === "checkout-payment-form") {
      e.preventDefault();
      if (state.checkoutUi.placing) return;
      const ccNumEl = form.elements.ccNumber;
      const brand = ccNumEl ? detectCardBrand(ccNumEl.value.replace(/\D/g, "")) : "";
      const fields = ["ccName", "ccNumber", "ccExp", "ccCvc"];
      if (!state.checkout.billingSame) {
        fields.push("billAddress1", "billCity", "billState", "billZip");
      }
      let firstInvalid = null;
      let errCount = 0;
      for (const name of fields) {
        const el = form.elements[name];
        if (!el) continue;
        if (name in state.checkout && !name.startsWith("cc")) state.checkout[name] = el.value;
        const msg = validateField(name, el.value, { brand });
        setFieldValidationUi(el, msg);
        if (msg) {
          errCount++;
          if (!firstInvalid) firstInvalid = el;
        }
      }
      if (errCount > 0) {
        announce(`${errCount} ${errCount === 1 ? "field needs" : "fields need"} attention`);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      state.checkoutUi.placing = true;
      const btn = document.getElementById("place-order-btn");
      if (btn) {
        btn.disabled = true;
        btn.setAttribute("aria-busy", "true");
        btn.innerHTML = `${icon("spinner")}<span>Placing order…</span>`;
      }

      const delay = prefersReducedMotion() ? 150 : 1200;
      setTimeout(() => {
        const totals = computeTotals(state.checkout.shippingMethod, true);
        const num = String(Date.now() % 100000).padStart(5, "0");
        state.lastOrder = {
          orderNumber: `KH-${num}`,
          firstName: state.checkout.firstName.trim(),
          lastName: state.checkout.lastName.trim(),
          email: state.checkout.email.trim(),
          address1: state.checkout.address1.trim(),
          address2: state.checkout.address2.trim(),
          city: state.checkout.city.trim(),
          state: state.checkout.state,
          zip: state.checkout.zip.trim(),
          methodName: totals.shippingMethod.name,
          arrivalDate: formatDeliveryDate(totals.shippingMethod.maxDays),
          lines: totals.expanded.map(item => ({
            product: item.product,
            variant: item.variant,
            qty: item.line.qty,
            lineTotal: item.lineTotal
          })),
          totals: {
            subtotal: totals.subtotal,
            promoCode: totals.promoCode,
            discount: totals.discount,
            shipping: totals.shipping,
            tax: totals.tax,
            total: totals.total
          }
        };
        state.cart.lines = [];
        state.cart.promo = null;
        saveCartToStorage();
        updateBagBadge(false);
        state.checkoutUi.placing = false;
        state.checkoutUi.accountSaved = false;
        window.location.hash = "#/checkout/confirmation";
      }, delay);
    }
  });

  /* Keyboard interactions: dialogs, tabs, quotes, Venn, variant sheet */
  document.addEventListener("keydown", (e) => {
    if (state.zoomOpen) {
      const dlg = document.getElementById("zoom-dialog");
      if (e.key === "ArrowUp") { e.preventDefault(); state.zoomState.y += 48; renderZoomStage(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); state.zoomState.y -= 48; renderZoomStage(); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); state.zoomState.x += 48; renderZoomStage(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); state.zoomState.x -= 48; renderZoomStage(); return; }
      trapKeydown(e, dlg, () => closeZoomDialog(true));
      return;
    }
    if (state.drawerOpen) {
      trapKeydown(e, document.getElementById("drawer"), () => closeDrawer(true));
      return;
    }
    if (state.mobileNavOpen) {
      trapKeydown(e, document.getElementById("mobile-nav"), () => closeMobileNav(true));
      return;
    }
    if (state.filterSheetOpen) {
      trapKeydown(e, document.getElementById("filter-sheet"), () => closeFilterSheet(true));
      return;
    }
    if (state.openFilterDropdown && e.key === "Escape") {
      const openGroup = state.openFilterDropdown;
      state.openFilterDropdown = null;
      syncOpenFilterDropdown();
      const btn = document.querySelector(`.filter-dd-btn[data-dd-group="${openGroup}"]`);
      if (btn) btn.focus();
      return;
    }
    if (state.quickAddVariantProductId && e.key === "Escape") {
      const pid = state.quickAddVariantProductId;
      state.quickAddVariantProductId = null;
      renderCurrentRoute({ preserveFocus: true });
      const qa = document.querySelector(`.quick-add-btn[data-product-id="${pid}"]`);
      if (qa) qa.focus();
      return;
    }

    const tab = e.target.closest(".stack-tab");
    if (tab) {
      const group = tab.closest("[data-tab-group]");
      if (!group) return;
      const tabs = Array.from(group.querySelectorAll(".stack-tab"));
      const idx = tabs.indexOf(tab);
      let nextIdx = -1;
      if (e.key === "ArrowDown") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowUp") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        tabs[nextIdx].focus();
        tabs[nextIdx].click();
      }
      return;
    }

    if (e.target.closest("#quote-controls")) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        document.querySelector('[data-action="quote-prev"]')?.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        document.querySelector('[data-action="quote-next"]')?.click();
      }
      return;
    }

    const venn = e.target.closest(".venn-group");
    if (venn && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      const key = venn.dataset.venn;
      state.activeVenn = state.activeVenn === key ? null : key;
      document.querySelectorAll(".venn-group").forEach(g => {
        g.setAttribute("aria-pressed", String(g.dataset.venn === state.activeVenn));
      });
      const cap = document.getElementById("venn-caption");
      if (cap) cap.textContent = state.activeVenn ? DATA.copy.vennCaptions[state.activeVenn] : DATA.copy.vennDefault;
    }
  });

  /* Venn hover & focus captions */
  document.addEventListener("pointerover", (e) => {
    const venn = e.target.closest(".venn-group");
    if (!venn) return;
    const cap = document.getElementById("venn-caption");
    if (cap) cap.textContent = DATA.copy.vennCaptions[venn.dataset.venn] || DATA.copy.vennDefault;
  });
  document.addEventListener("pointerout", (e) => {
    const venn = e.target.closest(".venn-group");
    if (!venn) return;
    const cap = document.getElementById("venn-caption");
    if (cap) cap.textContent = state.activeVenn ? DATA.copy.vennCaptions[state.activeVenn] : DATA.copy.vennDefault;
  });
  document.addEventListener("focusin", (e) => {
    const venn = e.target.closest(".venn-group");
    if (!venn) return;
    const cap = document.getElementById("venn-caption");
    if (cap) cap.textContent = DATA.copy.vennCaptions[venn.dataset.venn] || DATA.copy.vennDefault;
  });
  document.addEventListener("focusout", (e) => {
    const venn = e.target.closest(".venn-group");
    if (!venn) return;
    const cap = document.getElementById("venn-caption");
    if (cap) cap.textContent = state.activeVenn ? DATA.copy.vennCaptions[state.activeVenn] : DATA.copy.vennDefault;
  });

  /* Cross-tab storage sync */
  window.addEventListener("storage", (e) => {
    if (e.key === CART_KEY) {
      loadCartFromStorage();
      updateBagBadge(false);
      if (state.drawerOpen) renderDrawer();
      const p = parseHash().path;
      if (p === "/cart" || p.startsWith("/checkout")) renderCurrentRoute({ preserveFocus: true });
    } else if (e.key === CHECKOUT_KEY) {
      loadCheckoutFromStorage();
    }
  });

  window.addEventListener("hashchange", () => {
    closeAllOverlays();
    renderCurrentRoute();
  });

  /* Init */
  loadCartFromStorage();
  loadCheckoutFromStorage();
  if (!window.location.hash) {
    try { history.replaceState(null, "", "#/"); } catch (_) { window.location.hash = "#/"; }
  }
  renderCurrentRoute({ preserveFocus: true });
})();
