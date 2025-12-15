export interface Product {
  id: string;
  name: string;
  specifications: string;
  price: number;
  image: {
    src: string;
    alt: string;
    hint: string;
  };
}
