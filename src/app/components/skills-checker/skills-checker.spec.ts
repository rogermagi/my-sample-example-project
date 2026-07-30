import { SkillsChecker } from './skills-checker';

describe('SkillsChecker', () => {
  it('should mark lowercase skill names as available', () => {
    const component = new SkillsChecker();

    component.enteredSkill = 'angular';
    component.checkSkill();

    expect(component.result).toBeTrue();
  });

  it('should mark unknown skills as unavailable', () => {
    const component = new SkillsChecker();

    component.enteredSkill = 'python';
    component.checkSkill();

    expect(component.result).toBeFalse();
  });
});
