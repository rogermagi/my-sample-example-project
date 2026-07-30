import { Product } from './../../model/product';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-computed-signal-demo',
  imports: [],
  template: `
    <br />
    <button (click)="updateProductsArray('electronics')">Update Products</button>
    <br />
    <button (click)="searchProductsArray('smart')">Search Products</button>
  `,
  styles: ``,
})
export class ComputedSignalDemo {
  products = signal([
    {
      id: 'P001',
      name: 'Wireless Headphones',
      description: 'Noise-cancelling over-ear wireless headphones with long battery life.',
      price: 149.99,
      imageUrl: 'https://m.media-amazon.com/images/I/71NDLYRh5NL._AC_SX425_.jpg',
      rating: '4.5',
      reviewCount: 120,
      inStock: true,
      category: 'Electronics',
    },
    {
      id: 'P002',
      name: 'Smart Watch',
      description: 'Fitness tracking smartwatch with heart rate monitor and GPS.',
      price: 199.99,
      imageUrl: 'https://m.media-amazon.com/images/I/613Wp+zE4qL._AC_SL1280_.jpg',
      rating: '4.3',
      reviewCount: 85,
      inStock: true,
      category: 'Wearables',
    },
    {
      id: 'P003',
      name: 'Gaming Mouse',
      description: 'Ergonomic gaming mouse with customizable DPI and RGB lighting.',
      price: 59.99,
      imageUrl: 'https://m.media-amazon.com/images/I/61BJ2MpgTTL._AC_SY300_SX300_QL70_ML2_.jpg',
      rating: '4.6',
      reviewCount: 210,
      inStock: true,
      category: 'Accessories',
    },
    {
      id: 'P004',
      name: 'Mechanical Keyboard',
      description: 'Backlit mechanical keyboard with blue switches for tactile feedback.',
      price: 89.99,
      imageUrl: 'https://m.media-amazon.com/images/I/71T1WQSxp9L._AC_SY300_SX300_QL70_ML2_.jpg',
      rating: '4.7',
      reviewCount: 150,
      inStock: false,
      category: 'Accessories',
    },
    {
      id: 'P005',
      name: '4K Monitor',
      description: 'Ultra HD 27-inch monitor with vibrant colors and slim design.',
      price: 329.99,
      imageUrl: 'https://m.media-amazon.com/images/I/81tizzS173L._AC_SX425_.jpg',
      rating: '4.4',
      reviewCount: 95,
      inStock: true,
      category: 'Electronics',
    },
    {
      id: 'P006',
      name: 'Bluetooth Speaker',
      description: 'Portable waterproof speaker with deep bass and long battery life.',
      price: 79.99,
      imageUrl: 'https://m.media-amazon.com/images/I/81GCkvM2mIL._AC_SY300_SX300_QL70_ML2_.jpg',
      rating: '4.2',
      reviewCount: 60,
      inStock: true,
      category: 'Eletronics',
    },
  ]);

  categories = signal(['all', 'electronics', 'accessories', 'home', 'wearables', 'clothing']);
  filtered = this.products();

  updateProductsArray(category: string) {
    if (category !== 'all') {
      this.filtered = this.filtered.filter(
        (p) => p.category.toLocaleLowerCase() === category.toLocaleLowerCase(),
      );
    }
    for (const product of this.filtered) {
      console.log(product.name);
    }
  }

  searchProductsArray(searchTerm: string) {
    if (searchTerm) {
      const term = searchTerm.toLocaleLowerCase();
      this.filtered = this.filtered.filter(
        (p) =>
          p.name.toLocaleLowerCase().includes(term) ||
          p.description.toLocaleLowerCase().includes(term),
      );
    }
    for (const product of this.filtered) {
      console.log(product.name);
    }
  }
}
