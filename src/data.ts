import { Review, Tenant, Amenity, FaqItem } from "./types";

export const CONTACT_INFO = {
  name: "ONE Expressway",
  phone: "0303 3199188",
  phoneFormatted: "0303 3199188",
  address: "One Expressway Plaza, Gulberg Greens Interchange, Islamabad Expressway, Gulberg Greens, Interchange, Islamabad, 44000, Pakistan",
  googleRating: 4.2,
  reviewCount: "2,969",
  mapsProfileUrl: "https://share.google/T54IVV5FqtpYEJSFd",
  embedMapsUrl: "https://www.google.com/maps?q=One+Expressway+Plaza,+Gulberg+Greens+Interchange,+Islamabad+Expressway,+Gulberg+Greens,+Islamabad,+44000,+Pakistan&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=One+Expressway+Plaza,+Gulberg+Greens+Interchange,+Islamabad+Expressway,+Islamabad,+44000,+Pakistan",
};

export const ANCHOR_TENANT: Tenant = {
  name: "Imtiaz Mega Store",
  type: "retail",
  description: "As our prestigious anchor tenant, Imtiaz Mega Store offers an unparalleled world-class shopping experience. Dedicated to bringing convenience and high quality under one roof, it spans a vast state-of-the-art layout designed for elite retail journeys.",
  details: [
    "Premium Grocery & Essentials",
    "Fresh Produce, Fruits & Organic Vegetables",
    "Premium Meat, Fish & Seafood Counters",
    "In-house Gourmet Bakery & Patisserie",
    "Electronics & Smart Appliances",
    "Garments, Apparel & Accessories",
    "General Household & Lifestyle Goods"
  ],
  features: "Everything under one roof"
};

export const DINING_BRANDS: Tenant[] = [
  {
    name: "McDonald's",
    type: "dining",
    description: "The global gold standard in quick-service hospitality, delivering iconic, beloved flavors in a pristine and welcoming environment."
  },
  {
    name: "Pizza Hut",
    type: "dining",
    description: "Renowned for signature pan pizzas, hot garlic breads, and delightful family dining memories crafted with passion."
  },
  {
    name: "Subway",
    type: "dining",
    description: "Custom-made fresh sandwiches, delicious wraps, and healthy dining selections tailored precisely to your taste."
  }
];

export const CORPORATE_TENANTS: string[] = [
  "Ciklum",
  "Graana",
  "Kufpec",
  "10Pearls",
  "Reon Energy"
];

export const AMENITIES: Amenity[] = [
  {
    title: "Secure Underground Parking",
    description: "Spacious, multi-tier basement parking facility across levels B1 and B2, offering secure and direct lift access to all shopping floors.",
    iconName: "ParkingSquare"
  },
  {
    title: "Exemplary Cleanliness & Hygiene",
    description: "Impeccably maintained building common areas, public spaces, and clean, high-grade washroom facilities offering maximum comfort.",
    iconName: "Sparkles"
  },
  {
    title: "Adjoining Petrol Pump",
    description: "A conveniently located petrol service station immediately adjacent to the plaza, perfect for re-fueling during your visit.",
    iconName: "Fuel"
  },
  {
    title: "Dedicated Security & Concierge",
    description: "Professional, cooperative security staff on-site 24/7, providing assistance and ensuring a safe, welcoming experience for all guests.",
    iconName: "ShieldCheck"
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Zainab",
    rating: 5,
    badge: "Local Guide",
    text: "ONE Expressway has completely elevated our shopping routine. Having Imtiaz Mega Store here makes monthly grocery and Eid preparation run so smoothly. It truly is a convenient one-roof shopping destination in Islamabad.",
    category: "Grocery"
  },
  {
    id: "rev-2",
    author: "Hamza",
    rating: 5,
    badge: "Local Guide",
    text: "The fresh produce section at the anchor store is top-notch. The selection of meat, fish, and fruits is always pristine, fresh, and highly premium. It's easily the best place along the Expressway for organic produce.",
    category: "Produce"
  },
  {
    id: "rev-3",
    author: "Mariam",
    rating: 5,
    badge: "Local Guide",
    text: "I am thoroughly impressed by the variety of original, imported, and high-quality products available here. You find everything you need without compromising on brand authenticity.",
    category: "Grocery"
  },
  {
    id: "rev-4",
    author: "Osman",
    rating: 5,
    badge: "Local Guide",
    text: "The food court features excellent brands like McDonald's, Pizza Hut, and Subway. The building is exceptionally clean, the washrooms are spotless, and the layout feels highly modern and comfortable.",
    category: "Dining & Cleanliness"
  },
  {
    id: "rev-5",
    author: "Ayesha",
    rating: 5,
    badge: "Active Contributor",
    text: "What sets this place apart is the friendly and cooperative staff. From the concierge to the retail team, everyone is incredibly welcoming and ready to guide you. It makes every visit highly enjoyable.",
    category: "Staff & Service"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Where is ONE Expressway located?",
    answer: "ONE Expressway Plaza is ideally situated at the Gulberg Greens Interchange on the Islamabad Expressway, Gulberg Greens, Islamabad, 44000, Pakistan. It represents the premier commercial hub connecting major residential and corporate sectors."
  },
  {
    question: "What is the primary anchor store at the mall?",
    answer: "The mall is anchored by the renowned Imtiaz Mega Store. It offers groceries, fresh produce, high-quality meat & fish counters, a bakery, home electronics, premium apparel & garments, and general household goods under one roof."
  },
  {
    question: "Is there secure parking available at ONE Expressway?",
    answer: "Yes. The mall features dedicated and secure underground parking facilities on basement levels B1 and B2, which provide direct access via elevators to the retail floors and corporate offices."
  },
  {
    question: "What food court brands are available?",
    answer: "Our modern food court features high-quality global quick-service brands, including McDonald's, Pizza Hut, and Subway, offering a clean, family-friendly dining environment."
  },
  {
    question: "Which corporate tenants have offices at ONE Expressway?",
    answer: "ONE Expressway is trusted by premier national and multinational corporations, hosting offices for Ciklum, Graana, Kufpec, 10Pearls, and Reon Energy."
  }
];
