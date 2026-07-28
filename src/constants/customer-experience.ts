export const menuFilters = ["All", "Signature coffee", "Espresso", "Filter coffee", "Tea", "Pastries", "Desserts"] as const;
export type MenuFilter = (typeof menuFilters)[number];

export const menuItems = [
  { name: "Silk Latte", category: "Signature coffee", note: "Velvet texture, toasted almond", price: "$8" },
  { name: "Cascara Tonic", category: "Signature coffee", note: "Coffee cherry, citrus, sparkle", price: "$9" },
  { name: "House Espresso", category: "Espresso", note: "Dark chocolate, almond, finish", price: "$6" },
  { name: "Cortado", category: "Espresso", note: "Equal parts, quietly intense", price: "$7" },
  { name: "Ethiopia Guji", category: "Filter coffee", note: "Stone fruit, jasmine, honey", price: "$8" },
  { name: "Hojicha Cloud", category: "Tea", note: "Roasted tea, soft milk, vanilla", price: "$8" },
  { name: "Morning Tart", category: "Pastries", note: "Seasonal fruit, cultured cream", price: "$9" },
  { name: "Burnt Basque", category: "Desserts", note: "Caramelized top, soft center", price: "$10" },
] as const;

export const faqItems = [
  { question: "Do I need a reservation?", answer: "Walk-ins are always welcome. Reservations are recommended for groups and slower afternoons when you would like to settle in without waiting." },
  { question: "Is takeaway available?", answer: "Yes. All of our coffee and a selection of pastries can be prepared to take away, with the same care as a cup enjoyed in the room." },
  { question: "Are pets welcome?", answer: "Well-behaved pets are welcome in our outdoor seating area. Service animals are welcome throughout the cafe." },
  { question: "Do you provide Wi-Fi?", answer: "We do. Our Wi-Fi is available for guests, though we encourage you to take your time and enjoy the room when you can." },
] as const;

export const instagramMoments = [
  { image: "/images/brand-story/instagram-room.jpg", alt: "Sunlit tables inside a quiet cafe", label: "The room" },
  { image: "/images/brand-story/instagram-cup.jpg", alt: "A coffee cup in soft morning light", label: "The morning" },
  { image: "/images/brand-story/instagram-pour.jpg", alt: "Coffee being prepared by hand", label: "The craft" },
  { image: "/images/brand-story/moment-people.jpg", alt: "Friends sharing a moment over coffee", label: "The company" },
] as const;
