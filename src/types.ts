export interface Review {
  id: string;
  author: string;
  rating: number;
  badge: string; // e.g. "Local Guide"
  text: string;
  category: "Grocery" | "Produce" | "Dining & Cleanliness" | "Staff & Service";
}

export interface Tenant {
  name: string;
  type: "retail" | "dining" | "corporate";
  description: string;
  details?: string[];
  features?: string;
}

export interface Amenity {
  title: string;
  description: string;
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
