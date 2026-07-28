export type SignatureDrink = {
  name: string;
  description: string;
  price: string;
  image: string;
  imageAlt: string;
};

export const signatureDrinks: SignatureDrink[] = [
  { name: "The House Espresso", description: "Dark chocolate, toasted almond, a lingering finish.", price: "$6", image: "/images/brand-story/signature-espresso.jpg", imageAlt: "A freshly poured espresso beside coffee beans" },
  { name: "Silk Latte", description: "Velvety microfoam folded over a balanced double shot.", price: "$8", image: "/images/brand-story/signature-latte.jpg", imageAlt: "A latte with a delicate foam surface" },
  { name: "Cold Brew No. 03", description: "Eighteen hours, low temperature, clean and quietly complex.", price: "$7", image: "/images/brand-story/signature-cold-brew.jpg", imageAlt: "Cold coffee in a clear glass on a cafe table" },
  { name: "Morning Tart", description: "Seasonal fruit, cultured cream, a crisp butter crust.", price: "$9", image: "/images/brand-story/signature-pastry.jpg", imageAlt: "A breakfast pastry arranged on a ceramic plate" },
];

export const craftSteps = [
  { number: "01", title: "Beans", copy: "We work with small farms and choose lots for clarity, sweetness, and character." },
  { number: "02", title: "Roasting", copy: "Each batch is developed slowly, letting the natural profile lead the roast." },
  { number: "03", title: "Brewing", copy: "Time, temperature, and touch are calibrated for every cup we serve." },
  { number: "04", title: "Serving", copy: "The final gesture is simple: made to order, presented with care." },
] as const;

export const menuCategories = [
  { name: "Coffee", detail: "Espresso, filter, slow bar", count: "08" },
  { name: "Tea", detail: "Single origin, botanical, iced", count: "06" },
  { name: "Desserts", detail: "Seasonal, delicate, house-made", count: "05" },
  { name: "Pastries", detail: "Baked each morning", count: "07" },
] as const;

export const customerMoments = [
  { image: "/images/brand-story/moment-interior.jpg", alt: "Warm cafe interior with tables and natural light", label: "The room" },
  { image: "/images/brand-story/moment-pour.jpg", alt: "Coffee being poured in a quiet cafe setting", label: "The ritual" },
  { image: "/images/brand-story/moment-cup.jpg", alt: "Close view of a coffee cup on a wooden table", label: "The pause" },
  { image: "/images/brand-story/moment-people.jpg", alt: "People enjoying coffee together in a warm cafe", label: "Together" },
] as const;
