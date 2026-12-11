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
  // Shown under Intro on the home page, in two columns (first half on the left).
  services: [
    "UX/UI design",
    "Web design",
    "Front-end development",
    "Design systems",
    "Branding & visual identity",
    "Art direction",
    "Storytelling & content",
  ],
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
  /** Points to shift the live page up inside the screen (e.g. to hide its fixed nav bar). */
  pageOffsetTop?: number;
  /** A plain strip over the top of the live page (e.g. to hide its fixed nav without scrolling). */
  pageCover?: { height: number; color: string };
  still?: string;
  /** Or: a tall page design that scrolls on the screen between two stops (image y in px). */
  scroll?: {
    image: string;
    imageSize: [number, number];
    stops: [number, number];
    /** Split-second stop at the first stop, slow scroll on to the second, then straight back up. */
    /** "slow": one even run down to stop 2 with a short pause at the top. */
    glide?: boolean | "slow";
    /** Seconds per loop (default 9.5, or 12 with glide); higher is slower. */
    duration?: number;
  };
  /**
   * A row of cards (one wide image) laid over part of the still, swiped sideways like a carousel:
   * rect is where the row sits on the screen [x, y, w, h] in screenSize px; stops are the row's x
   * offsets to swipe to (two), before it swipes back to the start.
   */
  swipe?: {
    image: string;
    imageSize: [number, number];
    rect: [number, number, number, number];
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
    /** Shape of the pair's slots as [width, height] (default square), e.g. [4, 5] for taller frames. */
    pairAspect?: [number, number];
    /** Leave out the side-by-side pair (e.g. when one big banner carries the section). */
    noPair?: boolean;
    /** A device mock with a design on its screen as the full-width block under the banner (replaces full). */
    fullScreen?: DeviceScreen;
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
    /** A device mock as the full-width banner under the pair (replaces banner). */
    bannerScreen?: DeviceScreen;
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
  /** "split": first colour as a big block on the left, the rest stacked on the right (default: stacked bands). */
  paletteLayout?: "stack" | "split";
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
    /** Panel colour behind the window (default light blue #E3E4EA). */
    color?: string;
    /** Instead of scrolling: two window-sized frames (16:10) that switch back and forth, like a slider. */
    frames?: [string, string];
  };
  /** A hand-built case study body (replaces the generic hero, overview and images). */
  caseStudy?: "veitur";
  heroScreen?: DeviceScreen;
  /** A live layer on the hero screen that visitors can play with (e.g. a carousel that opens on hover). */
  heroLive?: "lifetime-carousel";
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
    year: "2026",
    industry: "Music education",
    url: "https://domusvox.vercel.app/",
    summary: "Website for a singing school.",
    tags: ["Web design", "Development", "Branding"],
    intro:
      "Domus Vox is a singing school in Reykjavík with six choirs and solo singing lessons. I designed and built its new website, where every choir has its own page and it is easy to find where you belong.",
    body: [
      "Large black-and-white photographs, a refined serif and plenty of space give it the quiet feel of a concert programme, while dark blue, burgundy and warm beige carry the brand through every page.",
      "Behind that calm surface it is built to be practical. Every choir has its own page with its age group and teachers, the choirs can be swiped through on the front page, and news, events and applications are never more than a click away. I designed it in Figma and built it myself, so the details made it all the way from the design to the live site.",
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
    // The teacher slider on Syngjandi forskóli (domusvox.vercel.app/korar/syngjandi-forskoli, 1440 × 900 at 2×, site header hidden):
    // Arnar Dan, then the "Næsti" arrow to Sigríður Soffía, switching back and forth.
    pageShowcase: {
      image: "/work/domus-vox/kennari-1-v2.jpg",
      imageSize: [2880, 1800],
      frames: [
        "/work/domus-vox/kennari-1-v2.jpg",
        "/work/domus-vox/kennari-2-v2.jpg",
      ],
      alt: "The teacher slider on the Syngjandi forskóli page of the Domus Vox website",
      color: "#000A1F",
    },
    // Second square: the front-facing phone render (recoloured to the square's beige) with the mobile
    // Fréttir page (domusvox.vercel.app/frettir at 393 wide, 3×, under a 54pt status bar in the page colour).
    caseImages: {
      pairColors: [undefined, "#FAF9F7"],
      pairScreens: [
        undefined,
        {
          ...swedePhoneRender,
          mock: "/work/domus-vox/phone-render-faf9f7.jpg",
          still: "/work/domus-vox/phone-korar.jpg",
          // The six choir cards from the same capture (2032 × 468 pt row, at 2×), swiped to the 2nd and 3rd card.
          swipe: {
            image: "/work/domus-vox/phone-korar-cards.jpg",
            imageSize: [2032, 468],
            rect: [0, 347, 393, 468],
            stops: [336, 672],
          },
        },
      ],
    },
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
    year: "2025",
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
    url: "https://swede-lips.vercel.app/",
    // Draft intro — edit freely.
    intro:
      "Online store for Swede Lips, a Nordic lip brand, designed and built to show each shade as it looks worn and to make picking a liner and gloss pair simple.",
    summary: "",
    tags: ["Design", "Development", "Branding"],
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
    role: "Designer",
    year: "2026",
    industry: "Software",
    url: "https://www.gangverk.com/is",
    summary: "",
    tags: ["UX/UI Design", "Web design", "Development"],
    // Draft text — edit freely.
    intro:
      "The website for Gangverk, the software studio I work at as a designer.",
    body: [
      "The site is built around three things: the projects, what the studio does, from AI and data to software, product and design, and what the team is writing about.",
    ],
    tone: ["#111111", "#EDEDEB"],
    // Home card: Hæfni page in a dark browser window (narrow) + the monitor hero below (wide).
    // All screens captured from the live site (gangverk.com/is) at 1440 wide, 2×.
    // Home card: the iPad on the plinth from the case study (whole photo, so the narrow slot has room).
    cardDetailScreen: {
      mock: "/work/gangverk/ipad-plinth.jpg",
      mockSize: [866, 866],
      corners: [
        [168, 223],
        [728.5, 222.8],
        [728, 647.5],
        [168.5, 644.8],
      ],
      screenSize: [1376, 1032],
      mask: "/work/gangverk/ipad-plinth-screen.mask.png",
      shade: false,
      still: "/work/gangverk/ipad-work-services.jpg",
    },
    // Hero: front-facing monitor from Figma (Website '25 v2.0, node 10033:43942), 3502×2335, its gradient
    // background replaced with flat light grey #EDEDEB, with the
    // whole home page (1440×7326, 2×) scrolling on its screen.
    heroScreen: {
      mock: "/work/gangverk/monitor-front-grey.jpg",
      mockSize: [3502, 2335],
      // Screen: x 364.4–3109.5, y 370.8–1915.3 (measured along every edge; square corners), grown ~1px.
      corners: [
        [363.5, 370],
        [3110.5, 370],
        [3110.5, 1916.3],
        [363.5, 1916.3],
      ],
      // 2745 × 1544.5 display = 16:9 → laid out at 1440 × 810.
      screenSize: [1440, 810],
      shade: false,
      // Split-second stop at Magni (y 2400 at 2×), slowly on to the capabilities section (Þjónusta,
      // y 2962 → 5924 at 2×), then straight back up.
      scroll: {
        image: "/work/gangverk/home-full.jpg",
        imageSize: [2880, 14652],
        stops: [2400, 5924],
        glide: true,
      },
    },
    caseImages: {
      pair: ["/work/gangverk/verkefni.jpg", "/work/gangverk/haefni.jpg"],
      // Left square: phone lying on a table, from Figma (Website '25 v2.0, node 10033:43946), 1488×1984,
      // showing the live Capabilities page on mobile at the Data & Analytics section, so its video plays.
      // (On the live site the section anchors are shifted by one: #engineering is Data & Analytics.)
      pairScreens: [
        {
          mock: "/work/gangverk/phone-table.jpg",
          mockSize: [1488, 1984],
          // Screen edges: straight lines fitted to the outline of the lit screen where it meets the black
          // bezel (rms ≤ 0.7px); the corners are where those lines cross (outside the rounded corners).
          corners: [
            [58.3, 488.6],
            [657, 230.1],
            [1432.3, 1173.7],
            [829.5, 1469.6],
          ],
          screenSize: [393, 852],
          // iPhone screen (55pt corners) with the photo's own Dynamic Island cut out (measured: x 140–239.5,
          // y 10–39.6 in screen points), mapped through the perspective.
          mask: "/work/gangverk/phone-table-screen.mask.png",
          shade: false,
          page: "https://www.gangverk.com/capabilities#engineering",
          // The site's fixed nav (40px) is covered by a white strip, so the page keeps its own scroll
          // position and the heading sits below the Dynamic Island.
          pageCover: { height: 40, color: "#ffffff" },
          // Shown while the page loads (and with reduced motion): the same section captured at 393×852, 3×.
          still: "/work/gangverk/phone-data-analytics.jpg",
          // Square crop of the portrait photo, centred on the phone.
          coverPosition: [0.5, 0.21],
        },
        // Right square: iPad standing on a white plinth, from Figma (Website '25 v2.0,
        // node 10039:44361), 866×866, showing the Work page with the Services tab open
        // (captured at 1376×1032 — iPad Pro 13" landscape — at 2×).
        {
          mock: "/work/gangverk/ipad-plinth-zoom.jpg",
          // Cropped to 700×700 around the iPad (from x 97, y 110) so it fills more of the square.
          mockSize: [700, 700],
          // Screen edges from the outline of the lit screen.
          corners: [
            [71, 113],
            [631.5, 112.8],
            [631, 537.5],
            [71.5, 534.8],
          ],
          screenSize: [1376, 1032],
          // Rounded screen corners (26pt).
          mask: "/work/gangverk/ipad-plinth-zoom-screen.mask.png",
          shade: false,
          still: "/work/gangverk/ipad-work-services.jpg",
        },
      ],
      // No full-width block under the pair.
      noFull: true,
    },
  },
  {
    slug: "husfelag",
    title: "Holtsgata 24",
    client: "Holtsgata 24",
    role: "Design/developer",
    year: "2024",
    industry: "Housing",
    summary: "",
    tags: ["UX/UI Design", "Development", "Branding"],
    intro:
      "A web app I made for my own housing association. Running a housing association usually means email threads, paper minutes and invoices in someone's inbox. Holtsgata 24 gives the board and the owners one shared place.",
    body: [
      "I built Holtsgata 24 for the housing association in my building. Before, invoices sat in someone's inbox, meetings were planned over email and nobody had the full picture of the finances. Now everyone can see the balance, the bills and who lives in which apartment, and the board books meetings and writes the minutes in the same place.",
      "Every bill and document is kept together: invoices, reports, drawings and quotes. That also helps whoever buys an apartment next, because the building's whole history is there, ready to hand over.",
      "I designed it in Figma and built it with React and Supabase.",
    ],
    tone: ["#18325a", "#18325a"],
    // Home card: the Fundargerð screen on light blue, portrait 2400×3000 (narrow) + the laptop hero below (wide).
    images: { detail: "/work/husfelag/card-tablet.jpg" },
    // Hero: front-facing laptop from Figma (húsfélag, node 2017:17552), 3684×2456, with the
    // Reikningar og skjöl design (node 2007:16747, exported at 2× = 2880×1778, whole frame, navy bands top and bottom to 2880×1872) on its screen.
    heroScreen: {
      mock: "/work/husfelag/laptop-front.jpg",
      mockSize: [3684, 2456],
      // Screen corners: where the dark bezel turns into the lit screen (x 632.5–3049, y 224–1796),
      // grown ~2–3px on every side so the photo's old screen never peeks out.
      corners: [
        [630.5, 221],
        [3051, 221],
        [3050.5, 1798],
        [631, 1799],
      ],
      // 2416 × 1571 display = 1.538 aspect → laid out at 1440 × 936.
      screenSize: [1440, 936],
      topRadius: 6,
      shade: false,
      still: "/work/husfelag/reikningar-figma-v2.jpg",
    },
    // Colour palette from Figma (húsfélag, node 379:15620): the blue as a big block on the left,
    // off-white, light blue and yellow stacked on the right. (The Figma labels were copied from
    // another palette, so the names/hexes here are the blocks' real colours.)
    palette: [
      { name: "Blár", hex: "#18325A" },
      { name: "Hvítur", hex: "#FBFBFB" },
      { name: "Ljósblár", hex: "#B4DFFF" },
      { name: "Gulur", hex: "#DFFFB4" },
    ],
    paletteLayout: "split",
    caseImages: {
      // Second square: the screen alone (no bezel), rounded with a soft shadow on light blue #E4F3FF, showing the Fundargerð screen from
      // Figma (húsfélag, node 2022:19924, exported at 2× = 2880×1702), 3000×3000, served at quality 95.
      pair: [undefined, "/work/husfelag/ipad-fundargerd-v9.jpg"],
      noFull: true,
      // Banner: front-facing monitor from Figma (húsfélag, node 2022:20252; the source photo is only
      // 1200×822). On its screen: the Eigendur design from Figma (node 2021:17687, exported at 2× = 2880×1778)
      // with its cards re-rendered as six apartments 201–206 (mock eignarhlutfall, owners and sizes, same
      // Helvetica Neue styles), and 152px of empty space cut from the middle to fit 16:9 (2880×1626).
      bannerScreen: {
        mock: "/work/husfelag/monitor.jpg",
        mockSize: [1200, 822],
        // Screen: inside the ~14.5px black bezel, measured from brightness across each edge.
        corners: [
          [236.5, 202.5],
          [980, 202.5],
          [980, 622.5],
          [236.5, 622.5],
        ],
        screenSize: [1440, 813],
        shade: false,
        still: "/work/husfelag/monitor-screen-eigendur-v2.jpg",
      },
    },
  },
  {
    slug: "mylifetime",
    title: "Mylifetime",
    client: "A&E Television Networks",
    // PLACEHOLDER — your role and the year.
    role: "Design",
    year: "2026",
    industry: "Television",
    url: "https://www.mylifetime.com",
    summary: "",
    tags: ["UX/UI Design"],
    intro:
      "Lifetime is A&E Television Networks’ channel for original movies, drama and reality series. Mylifetime.com is where viewers stream full episodes, follow new seasons and read about the shows they love.",
    body: [
      "Following the launch of the redesigned History platform, I extended the system to Mylifetime, adapting it to reflect the channel’s unique brand and editorial voice. The aim was to provide Lifetime with the same flexibility and editorial focus, while ensuring the design and experience felt distinct.",
      "Made while working at Gangverk.",
    ],
    tone: ["#1c1c1c", "#2e2e2e"],
    // Home card, narrow slot: the phone close-up from Figma (Website '25 v2.0, node 9981:23852), with the same
    // Lifetime mobile screen as the banner's phone laid on it (inside the frame's rim, 36px bezel, 55pt corners),
    // the phone at 55% of the card's width, its top 16% down, on the photo's own #0D0D0D (the photo extended down by
    // repeating its last row) and running off the bottom. 2553×3191.
    // On light grey #EDEDEB: the phone cut out of the dark version (card-phone-lifetime-2.jpg) along its
    // rounded outline (x 580.5–1996, top 509.5, 235px corners) plus its side buttons.
    images: { detail: "/work/mylifetime/card-phone-lifetime-light.jpg" },
    // Hero: laptop on a steel table by headphones from Figma (Lifetime playground, node 391:14683), 2992×1995,
    // with the top of the single-hero Lifetime home page (Hero Carousel Preview, node 390:13039) on its screen.
    // Other mocks kept in the folder: laptop-dark.jpg (domus, node 1107:5411; screen corners [1043.1, 213],
    // [2414.8, 285.3], [2218, 1256], [823.8, 1129.2] at 1440 × 935), monitor.jpg / monitor-plum.jpg (node
    // 391:14674). The slanted-carousel page (node 390:11041) is home-carousel-still.jpg; with
    // heroLive: "lifetime-carousel" it plays the animated carousel.
    heroScreen: {
      // Front-facing iPad on black, drawn flat (3000×2000): aluminium rim, black bezel, screen exactly
      // x 500–2500, y 250–1750 with 60px corners. The angled iPad (ipad-black.jpg, node 10007:15466) is kept.
      mock: "/work/mylifetime/ipad-front-black.jpg",
      mockSize: [3000, 2000],
      corners: [
        [500, 250],
        [2500, 250],
        [2500, 1750],
        [500, 1750],
      ],
      // iPad Pro 13" landscape.
      screenSize: [1376, 1032],
      mask: "/work/mylifetime/ipad-front-black-screen-2.mask.png",
      shade: false,
      // The Lifetime home page (Hero Carousel Preview, 1440×5800 at 2×) scrolling slowly down to the
      // "He Couldn't Let Go" promo (top at 7608 in the image), back up, and only a short pause at the top.
      scroll: {
        image: "/work/mylifetime/home-full-v2.jpg",
        imageSize: [2880, 11600],
        stops: [0, 7608],
        glide: "slow",
        duration: 25,
      },
    },
    caseImages: {
      // One big banner instead of the pair: a phone lying on black by a laptop, from Figma (Website '25 v2.0,
      // node 10007:14951), 2992×1995. On its screen: the Lifetime mobile page (Crime Mobile, node 390:13814, at
      // 3×): under the nav, the lower part of the Featured Video card ("The Rap Game", page y 1680-1965), then
      // straight on to the "Now Streaming on Lifetime" carousel (from page y 2095.5), leaving out the grey ad
      // placeholder between them; with an iPhone status bar, Dynamic Island and home indicator. The screen's long sides are the old (blue) story card's sides; its ends are placed from the
      // photo's own Dynamic Island (centre 29.5pt from the top) and home indicator (10.5pt from the bottom),
      // scaled along the phone (their 812pt apart = 1675.5px). Corners [844.8, 657.9], [1328.9, 122.1],
      // [2817, 995.8], [2365, 1605.5]. Earlier pair images kept in the folder: mobile-flat-streaming-black.jpg,
      // phone-slab-streaming-v2.jpg and promo-banner-f3f3f3.jpg (the "He Couldn't Let Go" promo).
      noPair: true,
      banner: {
        image: "/work/mylifetime/banner-phone-laptop-3.jpg",
        size: [2992, 1995],
      },
      // Nothing under the banner. The browser window that was here (window-gradient-darker.jpg with
      // home-full-v2.jpg scrolling in it) is kept in the folder.
      noFull: true,
    },
  },
];

export const contact = {
  email: "eddafalak91@gmail.com",
  // "#" = placeholder until the real profile URLs are added.
  links: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "https://github.com/eddafalak" },
  ],
};
