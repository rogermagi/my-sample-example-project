import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-shopping-cart',
  imports: [],
  template: `
    <h2>Shopping Cart</h2>
    <table border="1">
      <tr>
        <th>Product</th>
        <th>Price</th>
      </tr>
      @for (product of products(); track product.name) {
        <tr>
          <td>{{ product.name }}</td>
          <td>\${{ product.price }}</td>
        </tr>
      }
    </table>
    <hr />
    <h3>Total Cost: \${{ totalCost() }}</h3>
  `,
  styles: ``,
})
export class ShoppingCart {
  products = signal([
    { name: 'Laptop', price: 1200 },
    { name: 'Mouse', price: 35 },
    { name: 'Keyboard', price: 60 },
    { name: 'Headset', price: 120 },
  ]);

  totalCost = computed(() =>
    this.products().reduce((total, product) => total + 1.054 * product.price, 0),
  );
}
