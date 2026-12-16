import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTasks } from '../context/TaskContext';
import { TaskCategory } from '../types/task';
import TaskCard from '../components/TaskCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type Filter = 'All' | TaskCategory;

const filters: Filter[] = ['All', 'Personal', 'College', 'Work'];

export default function HomeScreen({ navigation }: Props) {
  const { tasks, loading, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState<Filter>('All');

  const visibleTasks = useMemo(
    () => filter === 'All' ? tasks : tasks.filter((task) => task.category === filter),
    [tasks, filter]
  );
  const completedCount = tasks.filter((task) => task.completed).length;

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#536DFE" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>YOUR DAILY PLANNER</Text>
          <Text style={styles.heading}>Stay on top{'\n'}of your day.</Text>
        </View>
        <View style={styles.avatar}><Text style={styles.avatarText}>T</Text></View>
      </View>

      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryLabel}>YOUR PROGRESS</Text>
          <Text style={styles.summaryNumber}>{completedCount}<Text style={styles.summaryTotal}> / {tasks.length} done</Text></Text>
        </View>
        <Text style={styles.summaryEmoji}>✦</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My tasks</Text>
        <Text style={styles.taskCount}>{tasks.length} total</Text>
      </View>

      <View style={styles.filters}>
        {filters.map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={visibleTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>✧</Text>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.emptyText}>Add a task and make today count.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={() => toggleTask(item.id)}
            onDelete={() => deleteTask(item.id)}
            onOpen={() => navigation.navigate('TaskDetails', { taskId: item.id })}
          />
        )}
      />

      <Pressable style={styles.addButton} onPress={() => navigation.navigate('AddTask')}>
        <Text style={styles.addButtonText}>＋  Add new task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 18 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22 },
  eyebrow: { color: '#8C96A8', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 9 },
  heading: { color: '#17233C', fontSize: 30, fontWeight: '800', lineHeight: 35 },
  avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: '#E7ECFF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#536DFE', fontWeight: '800', fontSize: 18 },
  summary: { backgroundColor: '#536DFE', borderRadius: 20, padding: 19, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  summaryLabel: { color: '#DCE2FF', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  summaryNumber: { color: '#FFFFFF', fontSize: 28, fontWeight: '800', marginTop: 5 },
  summaryTotal: { color: '#DCE2FF', fontSize: 13, fontWeight: '500' },
  summaryEmoji: { color: '#FFFFFF', fontSize: 36 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  sectionTitle: { color: '#17233C', fontSize: 19, fontWeight: '800' },
  taskCount: { color: '#929BAD', fontSize: 12, fontWeight: '600' },
  filters: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filter: { borderRadius: 18, backgroundColor: '#EAEDF4', paddingHorizontal: 13, paddingVertical: 9 },
  filterActive: { backgroundColor: '#17233C' },
  filterText: { color: '#687387', fontSize: 11, fontWeight: '700' },
  filterTextActive: { color: '#FFFFFF' },
  list: { paddingBottom: 12, flexGrow: 1 },
  empty: { alignItems: 'center', paddingTop: 42 },
  emptyIcon: { color: '#A7B2FF', fontSize: 42, marginBottom: 10 },
  emptyTitle: { color: '#17233C', fontSize: 16, fontWeight: '800' },
  emptyText: { color: '#929BAD', fontSize: 12, marginTop: 6 },
  addButton: { backgroundColor: '#17233C', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginTop: 8, marginBottom: 18 },
  addButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
});