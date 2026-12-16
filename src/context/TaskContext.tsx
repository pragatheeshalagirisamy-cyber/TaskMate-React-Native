import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, TaskCategory } from '../types/task';

const STORAGE_KEY = '@taskmate/tasks';

type TaskContextValue = {
  tasks: Task[];
  loading: boolean;
  addTask: (title: string, category: TaskCategory) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
};

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored && active) setTasks(JSON.parse(stored) as Task[]);
      })
      .catch(() => {
        // The app remains usable if local storage cannot be read.
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)).catch(() => {
        // In-memory task changes still work if persistence is unavailable.
      });
    }
  }, [tasks, loading]);

  const addTask = useCallback((title: string, category: TaskCategory) => {
    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((current) => [newTask, ...current]);
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const value = useMemo(
    () => ({ tasks, loading, addTask, deleteTask, toggleTask }),
    [tasks, loading, addTask, deleteTask, toggleTask]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used inside TaskProvider');
  return context;
}