import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-product-inventory',
  imports: [],
  template: `
    <h2>Product Inventory</h2>

    <table border="1">
      <tr>
        <th>Product</th>
        <th>Stock</th>
        <th>Actions</th>
      </tr>
      @for (product of products(); track product.id) {
        <tr>
          <td>{{ product.name }}</td>
          <td>{{ product.stock }}</td>
          <td>
            <button (click)="increaseStock(product.id)">+++</button> &nbsp;&nbsp;
            <button (click)="decreaseStock(product.id)">---</button>
          </td>
        </tr>
      }
    </table>
  `,
  styles: `
    table {
      border-collapse: collapse;
      width: 80%;
    }
    th,
    td {
      border: 1px solid black;
      padding: 8px;
      text-align: left;
    }
  `,
})
export class ProductInventory {
  products = signal([
    { id: 1, name: 'Laptop', stock: 12 },
    { id: 2, name: 'Mouse', stock: 35 },
    { id: 3, name: 'Keyboard', stock: 15 },
    { id: 4, name: 'Monitor', stock: 8 },
  ]);

  increaseStock(id: number) {
    this.products.update((products) =>
      products.map((product) =>
        product.id === id ? { ...product, stock: product.stock + 1 } : product,
      ),
    );
  }

  decreaseStock(id: number) {
    this.products.update((products) =>
      products.map((product) =>
        product.id === id && product.stock > 0 ? { ...product, stock: product.stock - 1 } : product,
      ),
    );
  }
}
