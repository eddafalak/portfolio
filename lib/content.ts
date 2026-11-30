// All site copy lives here. Replace the placeholder text with your own.

export const site = {
  name: "Edda Falak",
  disciplines: "Creator/UI/UX/developer",
  availability: "Available for projects — 2027",
  location: "Reykjavík, Iceland",
  year: "2026",
  // PLACEHOLDER — replace with your own about text.
  about:
    "I'm a creative designer with a master's degree in strategic management, and a storyteller at heart. I create beautiful, usable interfaces and experiences, with a focus on visual identity.",
};

/** A device photo with a page design (live, still, or scrolling image) laid onto its screen. */
export type DeviceScreen = {
  mock: string;
  mockSize: [number, number];
  /** Screen corners in mock px: top-left, top-right, bottom-right, bottom-left. */
  corners: [
    [number, number],
    [number, number],
    [number, number],
    [number, number],
  ];
  /** Live page shown on the screen, and a still of it at screenSize. */
  page?: string;
  still?: string;
  /** Or: a tall page design that scrolls on the screen between two stops (image y in px). */
  scroll?: {
    image: string;
    imageSize: [number, number];
    stops: [number, number];
  };
  /** Browser viewport the page is laid out at (match the display's aspect). */
  screenSize?: [number, number];
  /** Radius of the display's top corners, in screenSize px. */
  topRadius?: number;
  /** Darken the screen slightly to sit in a dim photo. */
  shade?: boolean;
  /** Alpha mask (same size as the mock) of exactly where the screen is, so fingers etc. stay on top. */
  mask?: string;
  /** In a cropped (cover) slot: which part of the mock to keep, as [x, y] fractions. */
  coverPosition?: [number, number];
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  tags: string[];
  body: string[];
  /**
   * Images in /public for the home page row: a narrow portrait detail shot and a wide
   * main shot. The detail falls back to the palette (if any), then to colour tiles.
   */
  images?: { detail?: string; main?: string };
  /** Placeholder tile colours [detail, main] until images are added. */
  tone: [string, string];
  /** Case study page extras (all optional). */
  intro?: string;
  role?: string;
  industry?: string;
  url?: string;
  /** Case study images in /public: wide hero, a side-by-side pair, one full-width. */
  caseImages?: {
    hero?: string;
    /** Natural size of the hero image, so the slot keeps its proportions. */
    heroSize?: [number, number];
    /** Side-by-side pair (square slots); either may be left empty. */
    pair?: [string | undefined, string | undefined];
    /** Fill colours for the pair's slots while they have no image. */
    pairColors?: [string | undefined, string | undefined];
    /** Crop position (CSS object-position) for each image in the pair, e.g. "50% 35%". */
    pairPositions?: [string | undefined, string | undefined];
    /** A device mock per pair slot, with a design laid onto its screen (replaces that slot's image). */
    pairScreens?: [DeviceScreen | undefined, DeviceScreen | undefined];
    /**
     * Full-width banner under the pair: an image (with its natural size, to keep its proportions),
     * or just a colour tile (16:9) while it is still empty.
     */
    banner?: {
      image?: string;
      size?: [number, number];
      color?: string;
      /** Flat phone screens side by side: phone-size screenshots of the site's pages (replaces the image). */
      phones?: { image: string; label: string }[];
      /** The screenshots' size in points (default 390×844). */
      phoneSize?: [number, number];
      /** Screen corner radius in px (default 20). */
      phoneRadius?: number;
    };
    full?: string;
    /** Leave out the full-width block at the bottom. */
    noFull?: boolean;
  };
  /** Optional hero: a device mock with a live page laid onto its screen (replaces caseImages.hero). */
  /**
   * Optional colour palette, shown in the first square of the image pair.
   * `weight` sets each band's share of the height (like a brand palette sheet).
   */
  palette?: { name: string; hex: string; weight?: number }[];
  /**
   * Optional full-width showcase: a full page design shown in a rounded 16:10 window on a
   * light blue (#E3E4EA, from the palette) panel, scrolling slowly through the page (replaces caseImages.full).
   */
  pageShowcase?: {
    image: string;
    imageSize: [number, number];
    /** Two scroll stops: the image y (px) to bring to the top of the window. */
    stops?: [number, number];
    alt: string;
  };
  /** A hand-built case study body (replaces the generic hero, overview and images). */
  caseStudy?: "veitur";
  heroScreen?: DeviceScreen;
  /** Home card's narrow slot: a device mock with a design on its screen, cropped to fill the slot. */
  cardDetailScreen?: DeviceScreen;
};

/** Swede Lips: phone lying on a table, newsletter on screen (case-study pair + home card). */
const swedePhoneOnTable: DeviceScreen = {
  // Phone lying on a table by a lamp (Figma "Website 25 v2.0", node 10008:15492; 2400×1600, cropped to a
  // 1600×1600 square around the phone), showing the newsletter on the mobile homepage (node 820:4118;
  // its newsletter section 820:4219 exported at 2×). Screen corners: lines fitted to the inner edge of
  // the bezel, scanned in from outside the phone. The mask is an iPhone 13 screen (390×844 pt, 47pt
  // corners, the notch as measured in the photo) mapped through the perspective at 2×.
  mock: "/work/swede-lips/phone-table.jpg",
  mockSize: [1600, 1600],
  corners: [
    [903.1, 302.8],
    [1374.9, 561.3],
    [756.1, 1440.5],
    [246.6, 1152.2],
  ],
  screenSize: [390, 844],
  topRadius: 0,
  shade: false,
  mask: "/work/swede-lips/phone-table-screen.mask.png",
  still: "/work/swede-lips/mobile-newsletter.jpg",
};

/**
 * Swede Lips: a front-on rendered iPhone (Figma ideation, node 822:4369, 1062×1416), its navy background
 * recoloured to #F1F1EF (same light grey as the phone-screens banner) and extended sideways to 1416×1416 so the whole phone
 * fits a square. On screen: the "Pick your pair" section of swede-lips.vercel.app/build, captured at 393×852
 * (3×). Screen corners: lines fitted to the bezel's inner edge (scanned outward from the screen); the mask is
 * an iPhone 15 Pro screen with 45pt corners and the Dynamic Island, both measured in the render.
 */
const swedePhoneRender: DeviceScreen = {
  mock: "/work/swede-lips/phone-render-f1f1ef.jpg",
  mockSize: [1416, 1416],
  corners: [
    [445, 141.2],
    [969.5, 140.9],
    [969.5, 1275.6],
    [445, 1275.3],
  ],
  screenSize: [393, 852],
  topRadius: 0,
  shade: false,
  mask: "/work/swede-lips/phone-render-screen.mask.png",
  still: "/work/swede-lips/mobile-pick-your-pair-4.jpg",
};

export const projects: Project[] = [
  {
    slug: "domus-vox",
    title: "Domus Vox",
    client: "Domus Vox",
    // PLACEHOLDER — your role and the year it launched.
    role: "Design & development",
    year: "20XX",
    industry: "Music education",
    url: "https://domusvox.is",
    summary: "Website for a singing school.",
    tags: ["Web design", "Development"],
    // PLACEHOLDER — replace with your own intro and overview.
    intro:
      "Placeholder intro: one or two sentences on what Domus Vox is and what the new website does for it.",
    body: [
      "Placeholder overview: what the school needed, how you approached the design and build, and what shipped.",
      "A second paragraph can cover details worth showing, e.g. how people find a course, apply, or get in touch.",
    ],
    tone: ["#d9d3c7", "#b9ae9a"],
    // Home card: the palette (narrow) + the live laptop mock from heroScreen below (wide).
    // Hero: front-facing laptop mock from Figma (domus, node 1107:6009), 2191×1461,
    // with the live Domus Vox landing (moving hero included) on its screen.
    heroScreen: {
      mock: "/work/domus-vox/hero-front.png",
      mockSize: [2191, 1461],
      // Display rectangle measured from the mock's pixels: x 246.0–1943.0, y 109.2–1201.8.
      corners: [
        [246.0, 109.2],
        [1943.0, 109.2],
        [1943.0, 1201.8],
        [246.0, 1201.8],
      ],
      // 1697 × 1092.6 display = 1.553 aspect → laid out at 1440 × 927.
      screenSize: [1440, 927],
      // Rounded top corners: ~31 mock px ≈ 26 px at 1440 wide; bottom corners are square.
      topRadius: 26,
      shade: false,
      page: "https://domusvox.vercel.app/",
      still: "/work/domus-vox/landing-front.jpg",
    },
    // Full-width showcase: the Cantabile choir page from Figma (domus, node 986:4602), 1440×3906 at 2×.
    pageShowcase: {
      image: "/work/domus-vox/cantabile-v2.jpg",
      imageSize: [2880, 7812],
      // Stop 1: the Arnar Dan section (y 1781–2571) centred in the 900px window → top y 1726 → 3452 at 2×.
      // Stop 2: the photo row (y 2571–3512) centred in the window → top y 2591.5 → 5183 at 2×.
      stops: [3452, 5183],
      alt: "The Cantabile choir page from the Domus Vox website design",
    },
    // Second square left empty for now, in the palette's beige.
    caseImages: { pairColors: [undefined, "#FAF9F7"] },
    // Brand colours from Figma (domus, node 1107:6014).
    palette: [
      { name: "Dark blue", hex: "#000D29" },
      { name: "Burgundy", hex: "#660028" },
      { name: "Light grey", hex: "#E3E4EA" },
      { name: "Beige", hex: "#FAF9F7" },
    ],
  },
  {
    slug: "veitur",
    title: "Veitur",
    client: "Veitur",
    role: "Design",
    year: "2024–2025",
    industry: "Utilities",
    url: "https://www.veitur.is",
    summary: "Rebuilding Veitur's application flow",
    tags: ["UX/UI Design", "Design System"],
    intro:
      "Veitur is Iceland's largest utility company, providing hot water, electricity, cold water, and sewage to more than half the country. They serve the capital region along with towns and rural areas across South and West Iceland, and have been doing so for 85 years.",
    body: [],
    tone: ["#c9d2d6", "#9fb0b8"],
    // Built at Gangverk (gangverk.com/work/veitur); sections in app/components/veitur.
    caseStudy: "veitur",
  },
  {
    slug: "swede-lips",
    title: "Swede Lips",
    client: "Swede Lips",
    role: "Design/developer",
    year: "2026",
    industry: "Beauty",
    // Draft intro — edit freely.
    intro:
      "Online store for Swede Lips, a Nordic lip brand, designed and built to show each shade as it looks worn and to make picking a liner and gloss pair simple.",
    summary: "",
    tags: ["Design", "Development"],
    body: ["Case study text goes here."],
    tone: ["#2f3a33", "#4d5d52"],
    // Hero: MacBook at an angle on a grey shelf (Figma "Website 25 v2.0", node 9981:23749), with the
    // Swede Lips homepage design (node 819:2071, exported 1153×4096) scrolling on its screen.
    heroScreen: {
      mock: "/work/swede-lips/mock-laptop.jpg",
      mockSize: [2992, 1995],
      // Screen corners: lines fitted to the inner edge of the bezel, scanned in from outside the laptop.
      corners: [
        [978, 328],
        [2349, 338.5],
        [2342, 1313.3],
        [980.3, 1206],
      ],
      // MacBook Pro panel: 1440 × 935.
      screenSize: [1440, 935],
      topRadius: 12,
      shade: false,
      scroll: {
        image: "/work/swede-lips/homepage.jpg",
        imageSize: [1153, 4096],
        // Stop 1: the Lip wardrobe row; stop 2: the newsletter ("A little Swede in your inbox",
        // y 2667–2967 in the export) centred on the screen.
        stops: [700, 2440],
      },
    },
    // Home card, narrow slot: the same phone on the table, from the full 2400×1600 photo so the 4:5 crop
    // can centre on the phone with room on both sides (the square crop used on the case study is too tight).
    // Home card, left slot: the same phone render as in the case study (Pick your pair, on #F1F1EF).
    cardDetailScreen: swedePhoneRender,
    caseImages: {
      noFull: true,
      // Large banner under the tablet/phone pair: three flat phone screens (20px corners) on the brand's light
      // grey: the live site's front page, Crystal Birch product page and about page (swede-lips.vercel.app),
      // captured 390×920 at 3× with the welcome pop-up skipped (front and about laid out at the iPhone's
      // 844 height, the product page at 920 so its sticky bar sits at the bottom).
      banner: {
        color: "#F1F1EF",
        phoneSize: [390, 920],
        phoneRadius: 20,
        phones: [
          {
            image: "/work/swede-lips/phone-front-920.jpg",
            label: "Swede Lips front page",
          },
          {
            image: "/work/swede-lips/phone-product-920.jpg",
            label: "Swede Lips product page: Crystal Birch",
          },
          {
            image: "/work/swede-lips/phone-about-920.jpg",
            label: "Swede Lips about page",
          },
        ],
      },
      pairScreens: [
        {
          // Tablet from above, turned ~26° (Figma ideation 819:2344), showing the "Worn by" section of the
          // Crystal Birch product page (node 757:15231) as a still. Top, left and bottom screen edges were line-fitted in
          // the mock's pixels; the right edge is off the image, so TR/BR extend the top/bottom edges by the
          // iPad's 1.44 screen aspect.
          mock: "/work/swede-lips/tablet.jpg",
          mockSize: [1080, 1350],
          corners: [
            [409, 132],
            [1414, 617],
            [1080, 1312],
            [73, 831],
          ],
          screenSize: [1440, 1001],
          topRadius: 0,
          shade: false,
          // Still: the "Worn by" section of the product page (export y 2160–3078, 1321×918 = the screen's
          // 1.44 aspect).
          still: "/work/swede-lips/product-page-worn-by.jpg",
        },
        swedePhoneRender,
      ],
    },
  },
  {
    slug: "gangverk",
    title: "Gangverk",
    client: "Gangverk",
    // PLACEHOLDER — your role and the year it launched.
    role: "Design & development",
    year: "20XX",
    summary: "Website",
    tags: ["Website"],
    body: ["Case study text goes here."],
    tone: ["#b8836a", "#9a6650"],
  },
  {
    slug: "husfelag",
    title: "Húsfélag",
    client: "Húsfélag",
    // PLACEHOLDER — the line next to the name, tags, your role and the year.
    year: "20XX",
    summary: "",
    tags: [],
    body: ["Case study text goes here."],
    tone: ["#1f1f1f", "#3a3a3a"],
  },
];

export const contact = {
  email: "hello@example.com",
  // "#" = placeholder until the real profile URLs are added.
  links: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "https://github.com/eddafalak" },
  ],
};
