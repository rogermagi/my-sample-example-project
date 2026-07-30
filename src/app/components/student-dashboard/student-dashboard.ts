import { Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-student-dashboard',
  imports: [DecimalPipe],
  template: `
    <h2>Student Dashboard</h2>

    <table border="1">
      <tr>
        <th>Name</th>
        <th>Marks</th>
      </tr>

      @for (student of students(); track student.name) {
        <tr>
          <td>{{ student.name }}</td>
          <td>{{ student.marks }}</td>
        </tr>
      }
    </table>
    <hr />
    <h3>Total Students : {{ totalStudents() }}</h3>
    <h3>Average Marks : {{ averageMarks() | number: '1.2-2' }}</h3>
    <h3>Highest Marks : {{ highestMarks() }}</h3>
    <h3>Passed Students : {{ passedStudents() }}</h3>
  `,
  styles: ``,
})
export class StudentDashboard {
  students = signal([
    { name: 'John', marks: 78 },
    { name: 'Mary', marks: 92 },
    { name: 'David', marks: 88 },
    { name: 'Nancy', marks: 65 },
  ]);

  totalStudents = computed(() => this.students().length);

  averageMarks = computed(() => {
    const total = this.students().reduce((sum, student) => sum + student.marks, 0);
    return total / this.students().length;
  });

  highestMarks = computed(() =>
    this.students().reduce(
      (highest, student) => (student.marks > highest ? student.marks : highest),
      0,
    ),
  );

  passedStudents = computed(() => this.students().filter((student) => student.marks >= 50).length);
}
