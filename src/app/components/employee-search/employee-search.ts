import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-search',
  imports: [FormsModule],
  template: `
    <h2>Employee Search</h2>

    <input [(ngModel)]="searchTerm" placeholder="Enter ID or Name" /> <br />
    <button (click)="searchEmployee()">Search</button>

    @if (employee(); as selectedEmployee) {
      <p>ID : {{ selectedEmployee.id }}</p>
      <p>Name : {{ selectedEmployee.name }}</p>
      <p>Department : {{ selectedEmployee.department }}</p>
    } @else {
      <p>Employee not found</p>
    }
  `,
  styles: ``,
})
export class EmployeeSearch {
  employees = [
    { id: 101, name: 'John', department: 'IT' },
    { id: 102, name: 'Mary', department: 'HR' },
    { id: 103, name: 'David', department: 'Finance' },
    { id: 104, name: 'Nancy', department: 'IT' },
  ];

  searchTerm = '';
  employee = signal<any>(null);

  searchEmployee() {
    const result = this.employees.find(
      (employee) =>
        employee.id === Number(this.searchTerm) ||
        employee.name.toLocaleLowerCase().includes(this.searchTerm.toLocaleLowerCase()),
    );
    this.employee.set(result ?? null);
  }
}
