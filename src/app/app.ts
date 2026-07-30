import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { Header } from './layout/header/header';
/* import { ComputedSignalDemo } from './components/computed-signal-demo/computed-signal-demo';
import { SignalDemo } from './components/signal-demo/signal-demo';
import { StudentCounter } from './components/student-counter/student-counter';
import { ProductInventory } from './components/product-inventory/product-inventory';
import { EmployeeSearch } from './components/employee-search/employee-search';
import { ShoppingCart } from './components/shopping-cart/shopping-cart';
import { ProductFilter } from './components/product-filter/product-filter';
import { SkillsChecker } from './components/skills-checker/skills-checker'; */
import { StudentDashboard } from './components/student-dashboard/student-dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, StudentDashboard],
  /*SkillsChecker, ShoppingCart, ProductFilter  EmployeeSearch, ComputedSignalDemo, SignalDemo, StudentCounter, ProductInventory */

  template: `
    <!-- <app-header />
         <h2>
      Current AppName: <b>{{ appName.toUpperCase() }}</b>
    </h2>
    <h2>
      Current title: <b>{{ title().toUpperCase() }} </b>
    </h2> -->

    <!--     <h2>
      Current UserName: <b>{{ this.user().name.toUpperCase() }}</b>
    </h2>
    <h2>
      Current UserAge: <b>{{ this.user().age }} </b>
    </h2> -->

    <!--     <h2>
      Current UserName: <b>{{ this.fruits() }}</b>
    </h2> -->

    <!-- <br />
    <br />
    <button type="button" (click)="setMethod()">Set</button>
    <br />
    <br />
    <button type="button" (click)="updateMethod()">Update</button>
    <app-computed-signal-demo />
    <app-signal-demo />
    <app-student-counter />
    <app-product-inventory />
    <app-employee-search />
    <app-shopping-cart />
    <app-product-filter />
    <app-skills-checker /> -->
    <app-student-dashboard />
    <router-outlet />
  `,
  styles: [],
})
export class App {
  //Signals
  /* appName = 'ECommerce Project';*/
  title = signal('my-project');
  user = signal({ name: 'John', age: 25 });

  fruits = signal(['apple', 'orange', 'grapes']);

  /* setMethod() {
    this.fruits.set(['pomegranate']);
  }

  updateMethod() {
    this.fruits.update((currentItems) => [...currentItems, 'pomegranate']);
  } */

  setMethod() {
    this.user.set({ name: 'Jane', age: 30 });
  }

  updateMethod() {
    this.user.update((currentUser) => ({
      ...currentUser,
      name: currentUser.name + ' Doe',
      age: currentUser.age + 25,
    }));
  }

  /*   setMethod() {
    this.title.set('new-project-set');
  }

  updateMethod() {
    this.title.update((currentValue) => currentValue + '-update');
  } */
}
