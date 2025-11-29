/**
 * Class Bridge App
 * A comprehensive school management system
 */

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import HomeScreen from './src/screens/HomeScreen';
import ClassesScreen from './src/screens/ClassesScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import TasksScreen from './src/screens/TasksScreen';
import ProfileScreen from './src/screens/ProfileScreen';

import { Student, UserRole, Class, Message, Task } from './src/types/UserTypes';

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [userRole] = useState<UserRole>('student'); // In a real app, this would come from auth

  // Mock user data
  const mockUser: Student = {
    id: '1',
    name: 'John Doe',
    role: 'student',
    grade: '10th Grade',
    studentId: 'STU-001',
    avatar: 'https://via.placeholder.com/100',
    email: 'john.doe@example.com',
  };

  // Mock data
  const mockClasses: Class[] = [
    {
      id: '1',
      subject: 'Mathematics',
      teacherId: 'teacher-1',
      students: ['1', '2', '3'],
      schedule: {
        day: 'Mon',
        period: '1',
        startTime: '09:00',
        endTime: '10:00',
      },
      materials: [],
      assignments: [],
    },
    {
      id: '2',
      subject: 'Science',
      teacherId: 'teacher-2',
      students: ['1', '2', '3'],
      schedule: {
        day: 'Tue',
        period: '2',
        startTime: '10:30',
        endTime: '11:30',
      },
      materials: [],
      assignments: [],
    },
  ];

  const mockMessages: Message[] = [
    {
      id: '1',
      senderId: 'teacher-1',
      recipientId: '1',
      content: 'Homework assignment due tomorrow',
      timestamp: '2023-11-28 09:30',
      read: false,
      type: 'chat',
    },
    {
      id: '2',
      senderId: 'admin',
      recipientId: '1',
      content: 'School assembly this Friday',
      timestamp: '2023-11-27 14:20',
      read: true,
      type: 'announcement',
    },
  ];

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Math Homework',
      description: 'Complete exercises 1-10 on page 45',
      dueDate: '2023-11-29',
      assignedBy: 'teacher-1',
      status: 'pending',
    },
    {
      id: '2',
      title: 'Science Project',
      description: 'Prepare presentation on the solar system',
      dueDate: '2023-12-05',
      assignedBy: 'teacher-2',
      status: 'in-progress',
    },
  ];

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeScreen 
          user={mockUser as Student} 
          onQuickActionPress={(action) => console.log('Quick action:', action)} 
        />;
      case 'Classes':
        return <ClassesScreen 
          userRole={userRole} 
          classes={mockClasses} 
          onClassPress={(classId) => console.log('Class pressed:', classId)} 
        />;
      case 'Messages':
        return <MessagesScreen 
          userRole={userRole} 
          messages={mockMessages} 
          onMessagePress={(messageId) => console.log('Message pressed:', messageId)} 
        />;
      case 'Tasks':
        return <TasksScreen 
          userRole={userRole} 
          tasks={mockTasks} 
          onTaskPress={(taskId) => console.log('Task pressed:', taskId)} 
        />;
      case 'Profile':
        return <ProfileScreen 
          userRole={userRole} 
          user={mockUser} 
          onSettingsPress={() => console.log('Settings pressed')} 
        />;
      case 'Dashboard':
        // For teachers, admins, and parents
        return <HomeScreen 
          user={mockUser as Student} 
          onQuickActionPress={(action) => console.log('Quick action:', action)} 
        />;
      default:
        return <HomeScreen 
          user={mockUser as Student} 
          onQuickActionPress={(action) => console.log('Quick action:', action)} 
        />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        {renderActiveScreen()}
        <BottomTabNavigator 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          userRole={userRole} 
        />
      </View>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default App;
