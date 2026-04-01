export interface Product {
  id: number;
  name: string;
  price: number;
  weight: string;
  flavor: 'strawberry' | 'apricot' | 'cherry' | 'fig' | 'blackberry' | 'quince';
  color: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Çilek Reçeli',
    price: 85,
    weight: '500g',
    flavor: 'strawberry',
    color: '#DC2626'
  },
  {
    id: 2,
    name: 'Kayısı Reçeli',
    price: 90,
    weight: '500g',
    flavor: 'apricot',
    color: '#EA580C'
  },
  {
    id: 3,
    name: 'Vişne Reçeli',
    price: 95,
    weight: '500g',
    flavor: 'cherry',
    color: '#BE123C'
  },
  {
    id: 4,
    name: 'İncir Reçeli',
    price: 100,
    weight: '500g',
    flavor: 'fig',
    color: '#7C2D12'
  },
  {
    id: 5,
    name: 'Böğürtlen Reçeli',
    price: 110,
    weight: '500g',
    flavor: 'blackberry',
    color: '#581C87'
  },
  {
    id: 6,
    name: 'Ayva Reçeli',
    price: 85,
    weight: '500g',
    flavor: 'quince',
    color: '#CA8A04'
  }
];
