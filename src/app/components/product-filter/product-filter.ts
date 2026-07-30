import { Product } from './../../model/product';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-filter',
  imports: [FormsModule],
  template: `
    <select name="productList" [(ngModel)]="category" (change)="filterProducts()">
      @for (option of categories; track option) {
        <option [value]="option">{{ option }}</option>
      }
    </select>

    @for (product of filteredProducts(); track product.name) {
      <p>
        {{ product.name }}
        {{ product.category }}
      </p>
    }
  `,
  styles: ``,
})
export class ProductFilter {
  category = 'All';
  categories = ['All', 'Electronics', 'Fashion'];

  products = [
    { name: 'Laptop', category: 'Electronics' },
    { name: 'Shoes', category: 'Fashion' },
    { name: 'TV', category: 'Electronics' },
    { name: 'Watch', category: 'Fashion' },
    { name: 'Phone', category: 'Electronics' },
  ];

  filteredProducts = signal(this.products);

  filterProducts() {
    if (this.category === 'All') {
      this.filteredProducts.set(this.products);
    } else {
      this.filteredProducts.set(
        this.products.filter((product) => product.category === this.category),
      );
    }
  }
}
