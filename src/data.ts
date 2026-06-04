export interface Product {
  id: number;
  title: string;
  price: number;
  unit: string;
  description: string;
  image: string;
  isNew: boolean;
  discount: string | null;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Помидоры",
    price: 80,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/pomidori.png",
    isNew: false,
    discount: null
  },
  {
    id: 2,
    title: "Мясо",
    price: 600,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/m9s0.png",
    isNew: false,
    discount: "25% скидка"
  },
  {
    id: 3,
    title: "Картофель",
    price: 60,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/kartofel.png",
    isNew: false,
    discount: null
  },
  {
    id: 4,
    title: "Капуста",
    price: 60,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/kapusta.png",
    isNew: true,
    discount: null
  },
  {
    id: 5,
    title: "Огурцы",
    price: 55,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/ogurets.png",
    isNew: false,
    discount: "25% скидка"
  },
  {
    id: 6,
    title: "Бананы",
    price: 120,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/banana.png",
    isNew: false,
    discount: null
  },
  {
    id: 7,
    title: "Лук",
    price: 40,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/luk.png",
    isNew: true,
    discount: null
  },
  {
    id: 8,
    title: "Нут",
    price: 120,
    unit: "кг",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: "/images/nud.png",
    isNew: false,
    discount: null
  }
];
