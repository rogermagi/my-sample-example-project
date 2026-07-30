import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-student-counter',
  imports: [],
  template: `
    <h1><b>Student Counter </b></h1>
    <h4>Number of Students Registered: {{ studentCount() }}</h4>

    <button class=".btn-default" (click)="addStudent()" [disabled]="studentCount() === 25">
      Add Student
    </button>
    <br />
    <button class=".btn-default" (click)="removeStudent()" [disabled]="studentCount() === 0">
      Remove Student
    </button>

    @if (studentCount() >= 25) {
      <h3 style="color:red;">Maximum Batch size reached</h3>
    }
    @if (studentCount() <= 0) {
      <h3 style="color:red;">Minimum Batch size reached</h3>
    }
  `,
  styles: `
    .btn-default {
      color: darkcyan;
      background-color: blue;
    }
  `,
})
export class StudentCounter {
  studentCount = signal(15);

  addStudent() {
    this.studentCount.update((currentCount) => currentCount + 1);
  }

  removeStudent() {
    this.studentCount.update((currentCount) => currentCount - 1);
  }
}
