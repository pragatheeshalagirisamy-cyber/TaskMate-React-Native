import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { TaskCategory } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { validateTaskTitle } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTask'>;
const categories: TaskCategory[] = ['Personal', 'College', 'Work'];

export default function AddTaskScreen({ navigation }: Props) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Personal');
  const [error, setError] = useState('');
  const { addTask } = useTasks();

  function handleSave() {
    const validation = validateTaskTitle(title);
    if (validation.title) {
      setError(validation.title);
      return;
    }
    addTask(title, category);
    Alert.alert('Task added', 'Your task has been saved.');
    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Create a task</Text>
      <Text style={styles.subtitle}>Write it down. Make it happen.</Text>

      <Text style={styles.label}>TASK TITLE</Text>
      <TextInput
        value={title}
        onChangeText={(value) => { setTitle(value); if (error) setError(''); }}
        placeholder="e.g. Complete project report"
        placeholderTextColor="#A4ADBB"
        style={[styles.input, error ? styles.inputError : null]}
        maxLength={80}
        returnKeyType="done"
        accessibilityLabel="Task title"
      />
      {error ? <Text style={styles.error}>{error}</Text> : <Text style={styles.helper}>Keep it short and clear (2–80 characters).</Text>}

      <Text style={[styles.label, styles.categoryLabel]}>CHOOSE CATEGORY</Text>
      <View style={styles.categories}>
        {categories.map((item) => (
          <Pressable key={item} onPress={() => setCategory(item)} style={[styles.category, category === item && styles.categoryActive]}>
            <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save task</Text>
      </Pressable>
      <Pressable style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 22, flexGrow: 1 },
  heading: { color: '#17233C', fontSize: 27, fontWeight: '800', marginTop: 10 },
  subtitle: { color: '#8D97A8', fontSize: 13, marginTop: 7, marginBottom: 34 },
  label: { color: '#788398', fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 10 },
  input: { backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E3E7EF', padding: 16, fontSize: 14, color: '#17233C' },
  inputError: { borderColor: '#D45C6B' },
  helper: { color: '#9AA3B3', fontSize: 11, marginTop: 8 },
  error: { color: '#C43D52', fontSize: 11, marginTop: 8 },
  categoryLabel: { marginTop: 30 },
  categories: { flexDirection: 'row', gap: 9, flexWrap: 'wrap' },
  category: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 13, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF' },
  categoryActive: { backgroundColor: '#E9EDFF', borderColor: '#536DFE' },
  categoryText: { color: '#788398', fontWeight: '700', fontSize: 12 },
  categoryTextActive: { color: '#4058D6' },
  saveButton: { backgroundColor: '#536DFE', borderRadius: 15, padding: 16, alignItems: 'center', marginTop: 42 },
  saveText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  cancelButton: { padding: 15, alignItems: 'center', marginTop: 4 },
  cancelText: { color: '#7C879A', fontWeight: '700' },
});