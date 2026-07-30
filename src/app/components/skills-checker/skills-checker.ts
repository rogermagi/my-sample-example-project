import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skills-checker',
  imports: [FormsModule],
  template: `
    <h2>Skills Checker</h2>

    <input [(ngModel)]="enteredSkill" placeholder="Enter Skill" /><br />
    <button (click)="checkSkill()">CheckSkill</button><br />
    <hr />

    @if (result === true) {
      <h3 style="color:green;">Skill Available</h3>
    }
    @if (result === false) {
      <h3 style="color:red;">Skill Not Available</h3>
    }
  `,
  styles: ``,
})
export class SkillsChecker {
  skills = [
    'Angular',
    'TypeScript',
    'JavaScript',
    'NodeJS',
    'HTML',
    'CSS',
    'Photoshop',
    'SEO',
    'Spring Boot',
  ];

  enteredSkill = '';
  result = false;

  checkSkill() {
    const normalizedSkill = this.enteredSkill.trim().toLowerCase();
    const normalizedSkills = this.skills.map((skill) => skill.toLowerCase());

    this.result = normalizedSkills.includes(normalizedSkill);
  }
}
