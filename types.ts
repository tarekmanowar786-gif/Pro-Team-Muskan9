
export interface Product {
  id: number;
  name: string;
  benefit: string;
  price: string;
  image: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CaseStudy {
  id: number;
  client: string;
  service: string;
  results: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string; // TailWind gradient classes
}

export interface FAQItem {
  question: string;
  answer: string;
}
