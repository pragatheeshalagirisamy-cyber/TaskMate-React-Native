import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Task } from '../types/task';
import CategoryPill from './CategoryPill';

type Props = {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onOpen: () => void;
};

export default function TaskCard({ task, onToggle, onDelete, onOpen }: Props) {
  return (
    <View style={styles.card}>
      <Pressable onPress={onToggle} accessibilityRole="checkbox" accessibilityState={{ checked: task.completed }} style={styles.check}>
        <View style={[styles.checkbox, task.completed && styles.checked]}>
          {task.completed ? <Text style={styles.tick}>✓</Text> : null}
        </View>
      </Pressable>
      <Pressable style={styles.content} onPress={onOpen}>
        <Text style={[styles.title, task.completed && styles.done]} numberOfLines={2}>{task.title}</Text>
        <CategoryPill category={task.category} />
      </Pressable>
      <Pressable onPress={onDelete} accessibilityRole="button" accessibilityLabel={`Delete ${task.title}`} style={styles.delete}>
        <Text style={styles.deleteText}>×</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 11, flexDirection: 'row', alignItems: 'center', shadowColor: '#17233C', shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  check: { paddingRight: 12, paddingVertical: 8 },
  checkbox: { width: 23, height: 23, borderRadius: 8, borderWidth: 1.7, borderColor: '#C7CEDB', alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: '#536DFE', borderColor: '#536DFE' },
  tick: { color: '#FFFFFF', fontWeight: '900', fontSize: 14 },
  content: { flex: 1, gap: 8 },
  title: { color: '#17233C', fontSize: 15, fontWeight: '600' },
  done: { color: '#9AA3B3', textDecorationLine: 'line-through' },
  delete: { paddingHorizontal: 8, paddingVertical: 5, marginLeft: 5 },
  deleteText: { color: '#D45C6B', fontSize: 25, fontWeight: '400' },
});