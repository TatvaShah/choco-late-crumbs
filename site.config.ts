import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Chocolate Crumbs",
  tagline: "Custom buttercream cakes, floral and wedding cakes, and cupcakes, with pickup in Vaughan.",
  category: "Custom cakes",
  schemaType: "Bakery",
  area: "Vaughan, ON",
  siteUrl: "https://choco-late-crumbs-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#6b5344" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Cakes in Vaughan",
    headline: "Custom cakes and cupcakes",
    subhead: "Chocolate Crumbs makes custom cakes and cupcakes in Vaughan, including floral cakes, themed birthday cakes and two-tier wedding cakes. Pickup is in Vaughan. Send an Instagram message to order.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/choco.late_crumbs" },
    images: [
      { src: "/images/post-5.jpg", alt: "A teal floral buttercream cake by Chocolate Crumbs", width: 1080, height: 1080 },
      { src: "/images/post-9.jpg", alt: "A box of floral cupcakes by Chocolate Crumbs", width: 1080, height: 1144 },
      { src: "/images/post-11.jpg", alt: "A two-tone floral cake with white flowers by Chocolate Crumbs", width: 1080, height: 1080 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Custom cakes and cupcakes",
    "Floral, birthday and wedding cakes",
    "Pickup in Vaughan",
    "Order by Instagram message",
  ],

  about: {
    title: "Welcome to Chocolate Crumbs",
    body: [
      "Chocolate Crumbs is a Vaughan home bakery making custom cakes and cupcakes. Recent work includes floral buttercream cakes, a bows and sprinkles birthday cake, an ocean themed cake, cupcakes and a two-tier wedding cake.",
      "Pickup is in Vaughan. Send an Instagram message to order.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A teal floral buttercream cake by Chocolate Crumbs", width: 1080, height: 1080 },
  },

  menu: {
    label: "Menu",
    title: "Cakes and cupcakes",
    variant: "list",
    showPrices: false,
    priceNote: "Message for current pricing. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Cakes and cupcakes",
        items: [
          { name: "Custom birthday cakes", description: "Floral cakes, bows and sprinkles, ocean themes and other celebration designs shown in recent posts." },
          { name: "Floral cakes", description: "Buttercream floral cakes, including engagement and celebration cakes." },
          { name: "Wedding cakes", description: "A two-tier wedding cake was shown in a recent post." },
          { name: "Cupcakes" },
        ],
      },
    ],
    footnote: "Send an Instagram message to order. Pickup is in Vaughan.",
  },

  gallery: {
    title: "Recent cakes",
    items: [
      { src: "/images/post-5.jpg", width: 1080, height: 1080, alt: "A teal floral buttercream cake by Chocolate Crumbs", caption: "A floral buttercream cake", href: "https://www.instagram.com/p/DeMrA5iRCZr/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1144, alt: "A box of floral cupcakes by Chocolate Crumbs", caption: "Floral cupcakes", href: "https://www.instagram.com/p/Dd6kIDIx_mi/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1080, alt: "A two-tone floral cake with white flowers by Chocolate Crumbs", caption: "A floral celebration cake", href: "https://www.instagram.com/p/DdebS-WRpz3/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1170, alt: "A hello forty sheet cake with lilac flowers by Chocolate Crumbs", caption: "A birthday sheet cake", href: "https://www.instagram.com/p/DgK5lVJEUop/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1268, alt: "A two-tier wedding cake by Chocolate Crumbs", caption: "A two-tier wedding cake", href: "https://www.instagram.com/p/DdU03NsR8VY/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "A pink bows and sprinkles birthday cake by Chocolate Crumbs", caption: "A bows and sprinkles cake", href: "https://www.instagram.com/p/DgAqZuBka4O/" },
      { src: "/images/post-8.jpg", width: 1080, height: 1080, alt: "A Baby in Bloom floral cake by Chocolate Crumbs", caption: "A Baby in Bloom cake", href: "https://www.instagram.com/p/Dd_d-a_RabS/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1435, alt: "An ocean themed cake by Chocolate Crumbs", caption: "An ocean themed cake", href: "https://www.instagram.com/p/DeSi6OREZb7/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "choco.late_crumbs",
    embeds: ["https://www.instagram.com/p/DeMrA5iRCZr/", "https://www.instagram.com/p/Dd6kIDIx_mi/", "https://www.instagram.com/p/DdebS-WRpz3/"],
  },

  order: {
    label: "How to order",
    title: "Order a cake",
    intro: "Send an Instagram message to order. Pickup is in Vaughan.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Chocolate Crumbs! I would like to place an order.\nPreferred pickup date:\nCake or cupcakes:\nOccasion and theme:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/choco.late_crumbs" },
    ],
    note: "Pickup in Vaughan, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send an Instagram message to order." },
    { q: "What do you make?", a: "Custom cakes and cupcakes, including floral, birthday and wedding cakes." },
    { q: "Do you offer pickup?", a: "Yes. Pickup is in Vaughan, ON." },
  ],

  contact: {
    title: "Contact",
    area: "Vaughan, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/choco.late_crumbs/" },
    ],
  },

  seo: {
    title: "Chocolate Crumbs | Custom cakes in Vaughan",
    description: "Custom buttercream cakes, floral and wedding cakes, and cupcakes, with pickup in Vaughan. Order by Instagram message.",
    keywords: ["Chocolate Crumbs", "Vaughan cakes", "custom cakes Vaughan", "floral cakes Vaughan"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
