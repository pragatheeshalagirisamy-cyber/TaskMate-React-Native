import { TaskCategory } from '../types/task';

export type TaskFormErrors = {
  title?: string;
};

export function validateTaskTitle(title: string): TaskFormErrors {
  const trimmed = title.trim();

  if (!trimmed) {
    return { title: 'Please enter a task title.' };
  }

  if (trimmed.length < 2) {
    return { title: 'Task title must contain at least 2 characters.' };
  }

  if (trimmed.length > 80) {
    return { title: 'Task title must be 80 characters or fewer.' };
  }

  return {};
}

export function isTaskCategory(value: string): value is TaskCategory {
  return value === 'Personal' || value === 'College' || value === 'Work';
}