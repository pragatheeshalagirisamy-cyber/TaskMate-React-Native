import { isTaskCategory, validateTaskTitle } from '../src/utils/validation';

describe('validateTaskTitle', () => {
  it('rejects an empty title', () => {
    expect(validateTaskTitle('')).toEqual({ title: 'Please enter a task title.' });
  });

  it('rejects a title shorter than two characters', () => {
    expect(validateTaskTitle('A').title).toContain('at least 2');
  });

  it('accepts a valid title', () => {
    expect(validateTaskTitle('Finish assignment')).toEqual({});
  });

  it('rejects a title longer than 80 characters', () => {
    expect(validateTaskTitle('a'.repeat(81)).title).toContain('80 characters');
  });
});

describe('isTaskCategory', () => {
  it('accepts supported categories', () => {
    expect(isTaskCategory('College')).toBe(true);
    expect(isTaskCategory('Personal')).toBe(true);
    expect(isTaskCategory('Work')).toBe(true);
  });

  it('rejects unknown categories', () => {
    expect(isTaskCategory('Other')).toBe(false);
  });
});