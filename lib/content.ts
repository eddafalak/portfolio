// All site copy lives here. Replace the placeholder text with your own.

export const site = {
  name: "Edda Falak",
  disciplines: "Creator/UI/UX/developer",
  availability: "Available for projects — 2027",
  location: "Reykjavík, Iceland",
  year: "2026",
  // PLACEHOLDER — replace with your own about text.
  about:
    "Placeholder about: a few sentences on who you are, what you design and build, and what you care about in your work.",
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
    full?: string;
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
  heroScreen?: {
    mock: string;
    mockSize: [number, number];
    /** Screen corners in mock px: top-left, top-right, bottom-right, bottom-left. */
    corners: [
      [number, number],
      [number, number],
      [number, number],
      [number, number],
    ];
    /** Page shown on the screen, and a still of it at screenSize. */
    page: string;
    still: string;
    /** Browser viewport the page is laid out at (match the display's aspect). */
    screenSize?: [number, number];
    /** Radius of the display's top corners, in screenSize px. */
    topRadius?: number;
    /** Darken the screen slightly to sit in a dim photo. */
    shade?: boolean;
  };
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
    slug: "swede-lips",
    title: "Swede Lips",
    client: "Swede Lips",
    role: "Design/developer",
    // PLACEHOLDER — the year it launched.
    year: "20XX",
    summary: "Design/developer",
    tags: ["Design", "Development"],
    body: ["Case study text goes here."],
    tone: ["#2f3a33", "#4d5d52"],
  },
  {
    slug: "veitur",
    title: "Veitur",
    client: "Veitur",
    role: "Design",
    // PLACEHOLDER — the year it launched.
    year: "20XX",
    summary: "Design",
    tags: ["Design"],
    body: ["Case study text goes here."],
    tone: ["#c9d2d6", "#9fb0b8"],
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
