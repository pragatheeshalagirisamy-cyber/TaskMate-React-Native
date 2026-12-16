import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#F5F7FB' },
        headerShadowVisible: false,
        headerTintColor: '#17233C',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#F5F7FB' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'TaskMate', headerShown: false }} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: 'New task', presentation: 'modal' }} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ title: 'Task details' }} />
    </Stack.Navigator>
  );
}