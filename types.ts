export interface Product {
  id: string;
  name: string;
  description: string;
  price?: number;
  image: string;
  benefit: string;
  category: 'whey' | 'creatina' | 'encapsulados' | 'pre-treino';
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface EvolutionCase {
  id: number;
  name: string;
  duration: string;
  goal: string;
  image: string;
  description: string;
}