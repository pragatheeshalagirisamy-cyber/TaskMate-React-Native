import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TaskCategory } from '../types/task';

const categoryColors: Record<TaskCategory, { bg: string; text: string }> = {
  Personal: { bg: '#FCE8EF', text: '#B83262' },
  College: { bg: '#E7EEFF', text: '#3457B1' },
  Work: { bg: '#E5F5EC', text: '#23764A' },
};

export default function CategoryPill({ category }: { category: TaskCategory }) {
  const color = categoryColors[category];
  return (
    <View style={[styles.pill, { backgroundColor: color.bg }]}>
      <Text style={[styles.text, { color: color.text }]}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, alignSelf: 'flex-start' },
  text: { fontSize: 11, fontWeight: '700' },
});