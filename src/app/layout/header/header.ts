import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule],
  template: `
    <mat-toolbar class="flex-auto w-full">
      <div class="max-w-[1200px] w-full">John Doe ECommerce Store</div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {}
