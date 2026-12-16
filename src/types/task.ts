export type TaskCategory = 'Personal' | 'College' | 'Work';

export type Task = {
  id: string;
  title: string;
  category: TaskCategory;
  completed: boolean;
  createdAt: string;
};