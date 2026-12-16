import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTasks } from '../context/TaskContext';
import CategoryPill from '../components/CategoryPill';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

export default function TaskDetailsScreen({ route, navigation }: Props) {
  const { tasks, deleteTask, toggleTask } = useTasks();
  const task = tasks.find((item) => item.id === route.params.taskId);

  if (!task) {
    return <View style={styles.container}><Text style={styles.title}>Task not found</Text></View>;
  }

  function handleDelete() {
    Alert.alert('Delete task?', 'This task will be removed from your list.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteTask(task.id); navigation.goBack(); } },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>TASK DETAILS</Text>
      <Text style={[styles.title, task.completed && styles.completed]}>{task.title}</Text>
      <CategoryPill category={task.category} />
      <Text style={styles.status}>Status: {task.completed ? 'Completed' : 'In progress'}</Text>
      <Pressable style={styles.primary} onPress={() => toggleTask(task.id)}>
        <Text style={styles.primaryText}>{task.completed ? 'Mark as active' : 'Mark as completed'}</Text>
      </Pressable>
      <Pressable style={styles.delete} onPress={handleDelete}>
        <Text style={styles.deleteText}>Delete task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  eyebrow: { color: '#8C96A8', fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginTop: 18, marginBottom: 14 },
  title: { color: '#17233C', fontSize: 27, fontWeight: '800', marginBottom: 18 },
  completed: { textDecorationLine: 'line-through', color: '#929BAD' },
  status: { color: '#7E899C', marginTop: 22, marginBottom: 24, fontSize: 13 },
  primary: { backgroundColor: '#536DFE', borderRadius: 14, padding: 16, alignItems: 'center' },
  primaryText: { color: '#FFFFFF', fontWeight: '800' },
  delete: { padding: 16, alignItems: 'center', marginTop: 7 },
  deleteText: { color: '#C94F61', fontWeight: '700' },
});