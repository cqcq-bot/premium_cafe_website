export type BrandImage = {
  src: string;
  alt: string;
};

export type MenuItem = {
  name: string;
  category: string;
  note: string;
  price: string;
};

export type BrandConfig = typeof brand;

export const brand = {
  identity: {
    name: "D' Cafe",
    mark: "D'",
    location: "Johor Bahru, Malaysia",
    businessType: "Modern cafe, coffee, brunch, desserts and pastries",
    countryCode: "MY",
    region: "Johor",
    logo: {
      mark: "D'",
      wordmark: "D' Cafe",
      alt: "D' Cafe home",
    },
  },

  contact: {
    addressLines: ["9 Jalan Kelewang", "Taman Sri Tebrau", "80050 Johor Bahru", "Johor, Malaysia"],
    address: "9 Jalan Kelewang, Taman Sri Tebrau, 80050 Johor Bahru, Johor, Malaysia",
    addressSchema: {
      streetAddress: "9 Jalan Kelewang, Taman Sri Tebrau",
      postalCode: "80050",
      addressLocality: "Johor Bahru",
      addressRegion: "Johor",
      addressCountry: "MY",
    },
    phoneDisplay: "+60 7-332 3311",
    phoneHref: "tel:+6073323311",
    whatsappNumber: "6073323311",
    whatsappDefaultMessage: "Hi {name}, I'd like to make a reservation.",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=D%27%20Cafe%2C%209%20Jalan%20Kelewang%2C%20Taman%20Sri%20Tebrau%2C%20Johor%20Bahru",
    mapEmbedSrc: "https://www.google.com/maps?q=D%27%20Cafe%209%20Jalan%20Kelewang%20Taman%20Sri%20Tebrau%20Johor%20Bahru&output=embed",
    instagramHref: "https://www.instagram.com/dcafe.jb/",
    facebookHref: "https://www.facebook.com/dcafe.jb/",
    openingHours: {
      display: "Daily, 10AM-7PM",
      days: "Daily",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "19:00",
    },
    parking: {
      title: "Parking nearby",
      copy: "Street-side parking is available around the cafe. Allow extra time at busy brunch hours.",
    },
  },

  navigation: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Menu", href: "#experience-menu" },
      { label: "Gallery", href: "#gallery" },
      { label: "Visit", href: "#visit-us" },
    ],
    cta: { label: "Reserve now", href: "#reserve" },
  },

  hero: {
    eyebrow: "D' Cafe / Taman Sri Tebrau",
    title: "Coffee for",
    emphasis: "unhurried days.",
    description: "Fresh coffee, brunch plates and something sweet, served in a bright corner of Taman Sri Tebrau.",
    actions: {
      menu: "Explore the menu",
      menuHref: "#experience-menu",
      visit: "Find the cafe",
      visitHref: "#visit-us",
      reserve: "Reserve a table",
      reserveHref: "#reserve",
    },
    coffeeStageLabel: "Coffee cup illustration",
    highlightsLabel: "Cafe highlights",
    scrollLabel: "Scroll to explore",
    scrollAriaLabel: "Scroll to continue",
    images: [{ src: "/images/hero-coffee-cup.png", alt: "Coffee served at D' Cafe" }],
    highlights: [
      { title: "Coffee & brunch", copy: "Made to order" },
      { title: "Open daily", copy: "10AM-7PM" },
      { title: "Taman Sri Tebrau", copy: "Johor Bahru" },
    ],
  },

  about: {
    eyebrow: "A place to settle in",
    title: "Come for coffee.",
    emphasis: "Stay for brunch.",
    paragraphs: [
      "D' Cafe brings together fresh coffee, relaxed brunch plates and a bright, comfortable room in Taman Sri Tebrau.",
      "Meet someone, take a quiet break or start the weekend slowly. There is room for an easy table and a little more time.",
    ],
  },

  signatureMenu: {
    eyebrow: "Signature menu",
    title: "A good reason to",
    emphasis: "stay awhile.",
    intro: "Explore a short list of D' Cafe favourites, from the first pour to something satisfying at the end.",
    fullMenuLabel: "View the full menu",
    items: [
      { name: "Coffee for two", description: "A warm table, good conversation and a cup made to order.", price: "From RM 12", image: "/images/brand-story/signature-espresso.jpg", imageAlt: "Three coffees gathered around a cafe table" },
      { name: "Garden bowl", description: "Fresh greens, crisp textures and something bright for the table.", price: "From RM 20", image: "/images/brand-story/signature-latte.jpg", imageAlt: "A fresh salad bowl on a green table" },
      { name: "Iced latte", description: "Chilled espresso and milk, made for warm Johor Bahru afternoons.", price: "From RM 12", image: "/images/brand-story/signature-cold-brew.jpg", imageAlt: "An iced latte on a wooden cafe table" },
      { name: "Avo to my cado", description: "Avocado, greens and eggs on toast for an easy late morning.", price: "RM 30", image: "/images/brand-story/signature-pastry.jpg", imageAlt: "Avocado toast with eggs and greens" },
    ],
  },

  craftsmanship: {
    eyebrow: "The D' Cafe experience",
    title: "Made for the",
    emphasis: "middle of your day.",
    lead: "Fresh coffee, generous plates and a calm room for the part of the day you want to enjoy properly.",
    steps: [
      { number: "01", title: "Coffee", copy: "Freshly prepared cups for slow mornings, quick catch-ups and everything between." },
      { number: "02", title: "Brunch", copy: "Comforting plates with enough character for a long, unhurried table." },
      { number: "03", title: "Sweet", copy: "Desserts and pastries for the part of the day that deserves a little more." },
      { number: "04", title: "Room", copy: "A bright, leafy space for meeting, working or simply staying awhile." },
    ],
  },

  menu: {
    eyebrow: "The full menu",
    title: "Find your",
    emphasis: "next favourite.",
    intro: "From coffee and fresh pours to brunch, pastries and dessert, choose what sounds right for the table today.",
    filtersLabel: "Menu categories",
    resultsLabel: "menu items shown",
    emptyState: "There are no items listed in this category right now.",
    categories: [
      { name: "Coffee", detail: "Flat white, latte, iced coffee", count: "01" },
      { name: "Signature drinks", detail: "Fresh, bright, made to order", count: "02" },
      { name: "Pastries", detail: "Something small and sweet", count: "03" },
      { name: "Desserts", detail: "A proper finish to the table", count: "04" },
      { name: "Brunch", detail: "Comforting plates, easy mornings", count: "05" },
      { name: "Seasonal specials", detail: "Worth coming back for", count: "06" },
    ],
    filters: ["All", "Coffee", "Signature drinks", "Pastries", "Desserts", "Brunch", "Seasonal specials"],
    items: [
      { name: "Flat White", category: "Coffee", note: "A balanced everyday cup", price: "From RM 12" },
      { name: "Iced Latte", category: "Coffee", note: "Chilled espresso and milk", price: "From RM 12" },
      { name: "Pinky Grapefruit", category: "Signature drinks", note: "Bright, refreshing and made for the heat", price: "RM 15" },
      { name: "House fresh juice", category: "Signature drinks", note: "A fresh pour for the whole table", price: "From RM 15" },
      { name: "Avo to my cado", category: "Brunch", note: "Avocado, greens and eggs on toast", price: "RM 30" },
      { name: "Pulled Benny", category: "Brunch", note: "Pulled chicken, poached eggs and hollandaise", price: "RM 30" },
      { name: "Pot-a-tato Rosti", category: "Brunch", note: "Crisp rosti, egg and your choice of topping", price: "RM 32" },
      { name: "Fried Cauliflower", category: "Seasonal specials", note: "A moreish plate for sharing", price: "RM 20" },
      { name: "Pastry of the day", category: "Pastries", note: "Ask what is fresh from the counter", price: "Daily" },
      { name: "Dessert of the day", category: "Desserts", note: "Ask what is fresh from the counter", price: "Daily" },
    ] satisfies MenuItem[],
  },

  gallery: {
    eyebrow: "Gallery",
    title: "See the place",
    emphasis: "before you arrive.",
    lead: "A bright room, leafy corners and the kind of table that makes a coffee break last longer.",
    lightboxLabels: { previous: "Previous image", next: "Next image", close: "Close gallery" },
    images: [
      { src: "/images/brand-story/moment-interior.jpg", alt: "A bright cafe table surrounded by greenery and glass windows", label: "The room" },
      { src: "/images/brand-story/moment-pour.jpg", alt: "Coffee being prepared by hand in a warm cafe setting", label: "The ritual" },
      { src: "/images/brand-story/moment-cup.jpg", alt: "A coffee cup catching soft morning light", label: "The pause" },
      { src: "/images/brand-story/moment-people.jpg", alt: "Friends sharing a table over coffee", label: "Together" },
    ],
  },

  reviews: {
    eyebrow: "Google reviews",
    title: "Loved by",
    emphasis: "the neighbourhood.",
    lead: "See why guests return to D' Cafe for the coffee, the plates and the easy atmosphere.",
    rating: 4.5,
    ratingLabel: "Overall rating",
    reviewCount: 700,
    reviewCountLabel: "Google reviews",
    cardIntro: "See what guests say on Google",
    starsLabel: "5 out of 5 stars",
    avatarLabels: ["D", "C", "J"],
    highlights: [
      { quote: "A relaxing experience with a nice ambience, glass walls and greenery.", source: "Google guest review" },
      { quote: "The portions were just right, and the grapefruit was amazing.", source: "Google guest review" },
    ],
    cta: "Read all Google reviews",
  },

  reservation: {
    eyebrow: "Reserve your table",
    title: "Make time for",
    emphasis: "your table.",
    copy: "Choose a date and time for brunch, a catch-up or a quiet coffee. We will confirm the details through WhatsApp.",
    status: "Walk-ins are welcome. Reservations are recommended for groups.",
    submittedStatus: "Your WhatsApp message is ready. We will confirm your table there.",
    formLabels: { date: "Date", time: "Time", timePlaceholder: "Select", guests: "Guests" },
    submitLabel: "Reserve via WhatsApp",
    timeOptions: ["10:00", "11:30", "13:00", "15:00", "17:00"],
    guestOptions: ["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"],
  },

  visit: {
    eyebrow: "Visit us",
    title: "See you at",
    emphasis: "D' Cafe.",
    lead: "Find us in Taman Sri Tebrau, Johor Bahru. We are open daily for coffee, brunch and something sweet.",
    mapTitle: "Map showing D' Cafe in Taman Sri Tebrau, Johor Bahru",
    contactLabel: "Contact",
    findLabel: "Find us",
    hoursLabel: "Opening hours",
    directionsLabel: "Get directions",
    callLabel: "Call now",
  },

  faq: {
    eyebrow: "A few questions",
    title: "Before your",
    emphasis: "first visit.",
    items: [
      { question: "When are you open?", answer: "D' Cafe is open daily from 10AM to 7PM." },
      { question: "Do you take reservations?", answer: "Walk-ins are welcome. For a planned visit, use the reservation form and we will help arrange your table through WhatsApp." },
      { question: "Is takeaway available?", answer: "Coffee and selected pastries can be prepared to take away. Ask the team what is available when you visit." },
      { question: "Where should I park?", answer: "Street-side parking is available around Taman Sri Tebrau. During busy brunch periods, allow a little extra time to find a spot." },
    ],
  },

  instagram: {
    eyebrow: "On Instagram",
    title: "Follow the",
    emphasis: "daily pour.",
    cta: "Follow on Instagram",
    images: [
      { src: "/images/brand-story/instagram-room.jpg", alt: "Sunlit tables inside a leafy cafe", label: "The room" },
      { src: "/images/brand-story/instagram-cup.jpg", alt: "An iced latte in soft morning light", label: "The morning" },
      { src: "/images/brand-story/instagram-pour.jpg", alt: "Coffee being prepared by hand", label: "The craft" },
      { src: "/images/brand-story/moment-people.jpg", alt: "Friends sharing a moment over coffee", label: "The company" },
    ],
  },

  footer: {
    intro: "Fresh coffee, relaxed brunch and sweet things in a bright corner of Taman Sri Tebrau.",
    addressLinkLabel: "Taman Sri Tebrau, Johor Bahru",
    tagline: "See you at the table.",
    exploreLabel: "Explore",
    connectLabel: "Connect",
    socialLabels: { instagram: "Instagram", facebook: "Facebook" },
    exploreLinks: [
      { label: "About", href: "#about" },
      { label: "Signature menu", href: "#signature-menu" },
      { label: "Gallery", href: "#gallery" },
      { label: "Google reviews", href: "#reviews" },
      { label: "Visit us", href: "#visit-us" },
      { label: "Contact", href: "#contact" },
    ],
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    title: "D' Cafe | Coffee, Brunch & Desserts in Johor Bahru",
    description: "D' Cafe is a modern cafe in Taman Sri Tebrau, Johor Bahru, serving coffee, brunch, desserts and pastries daily from 10AM to 7PM.",
    keywords: ["D' Cafe", "Johor Bahru cafe", "Taman Sri Tebrau cafe", "Johor Bahru brunch", "coffee and desserts"],
    openGraphDescription: "A light-filled cafe for coffee, brunch and desserts in Taman Sri Tebrau, Johor Bahru.",
    twitterDescription: "Coffee, brunch and desserts daily in Taman Sri Tebrau, Johor Bahru.",
    locale: "en_MY",
    language: "en-MY",
    priceRange: "$$",
    image: {
      src: "/images/hero-coffee-cup.png",
      width: 700,
      height: 700,
      alt: "Coffee at D' Cafe in Johor Bahru",
    },
  },

  theme: {
    colors: {
      background: "#f4eee6",
      surface: "#f5eee6",
      surfaceWarm: "#e9dfd3",
      surfaceSoft: "#d9c8b7",
      surfaceMuted: "#e7dbce",
      surfaceDeep: "#ded0c0",
      menuBackground: "#efe6db",
      reviewsBackground: "#e2d5c8",
      ink: "#3e3025",
      inkStrong: "#3b241e",
      inkSoft: "#4c392b",
      muted: "#756457",
      mutedSoft: "#98785f",
      accent: "#89694d",
      accentWarm: "#a56d3f",
      accentLight: "#cda984",
      border: "#d2c2b2",
      borderSoft: "#cbb7a3",
      borderDeep: "#715646",
      dark: "#31271f",
      darkText: "#f2e7db",
      darkMuted: "#b7a49a",
      footerBackground: "#30251e",
      footerText: "#eee3d7",
      footerMuted: "#a88f7d",
      footerLabel: "#ae927c",
      footerBorder: "#5b493c",
      footerLink: "#dfd0c2",
      footerLinkHover: "#fff8f0",
      heroBackground: "#f4e6d2",
      heroBackgroundMid: "#eedac2",
      heroBackgroundEnd: "#e7d2b8",
      heroInk: "#2b1f16",
      heroAccent: "#a96b3d",
      light: "#fff8ef",
    },
  },
} as const;

export function getWhatsAppUrl(message: string = brand.contact.whatsappDefaultMessage) {
  const resolvedMessage = message.replace("{name}", brand.identity.name);
  return `https://wa.me/${brand.contact.whatsappNumber}?text=${encodeURIComponent(resolvedMessage)}`;
}
