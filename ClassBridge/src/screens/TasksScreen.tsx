import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Task, UserRole } from '../types/UserTypes';

interface TasksScreenProps {
  userRole: UserRole;
  tasks: Task[];
  onTaskPress: (taskId: string) => void;
}

const TasksScreen: React.FC<TasksScreenProps> = ({ 
  userRole, 
  tasks, 
  onTaskPress 
}) => {
  // Get views based on user role
  const getViewOptions = () => {
    switch(userRole) {
      case 'student':
        return ['Upcoming Assignments', 'Tests', 'Submissions'];
      case 'teacher':
        return ['Pending Submissions', 'Grading Queue', 'Created Tasks'];
      default:
        return ['Upcoming Assignments', 'Tests'];
    }
  };

  const viewOptions = getViewOptions();
  const [activeView, setActiveView] = React.useState(viewOptions[0]);

  const renderTaskItem = ({ item }: { item: Task }) => (
    <TouchableOpacity 
      style={styles.taskCard} 
      onPress={() => onTaskPress(item.id)}
    >
      <View style={styles.taskHeader}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={[
          styles.taskStatus, 
          { 
            backgroundColor: 
              item.status === 'submitted' ? '#e8f5e9' : 
              item.status === 'graded' ? '#e3f2fd' : 
              '#fff3e0'
          }
        ]}>
          {item.status}
        </Text>
      </View>
      <Text style={styles.taskDescription} numberOfLines={2}>
        {item.description}
      </Text>
      <View style={styles.taskFooter}>
        <Text style={styles.taskDueDate}>Due: {item.dueDate}</Text>
        <Text style={styles.assignedBy}>By: {item.assignedBy}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tasks</Text>
      </View>

      {/* View Options */}
      <View style={styles.viewOptionsContainer}>
        {viewOptions.map((view, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.viewOption,
              activeView === view ? styles.activeViewOption : styles.inactiveViewOption
            ]}
            onPress={() => setActiveView(view)}
          >
            <Text
              style={[
                styles.viewOptionText,
                activeView === view ? styles.activeViewOptionText : styles.inactiveViewOptionText
              ]}
            >
              {view}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tasks List */}
      <View style={styles.tasksContainer}>
        <FlatList
          data={tasks.filter(task => {
            // Filter tasks based on active view
            if (activeView === 'Upcoming Assignments') {
              return task.status === 'pending' || task.status === 'in-progress';
            } else if (activeView === 'Tests') {
              return task.title.toLowerCase().includes('test') || 
                     task.title.toLowerCase().includes('exam');
            } else if (activeView === 'Submissions') {
              return task.status === 'submitted' || task.status === 'graded';
            } else if (activeView === 'Pending Submissions') {
              return task.status === 'submitted';
            } else if (activeView === 'Grading Queue') {
              return task.status === 'submitted';
            } else if (activeView === 'Created Tasks') {
              return true; // For teacher created tasks
            }
            return true;
          })}
          renderItem={renderTaskItem}
          keyExtractor={item => item.id}
        />
      </View>

      {/* Quick Actions */}
      {userRole === 'teacher' && (
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity style={styles.createTaskButton}>
            <Text style={styles.createTaskButtonText}>Create Task</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  viewOptionsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 20,
    padding: 5,
  },
  viewOption: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 15,
  },
  activeViewOption: {
    backgroundColor: '#007AFF',
  },
  inactiveViewOption: {
    backgroundColor: 'transparent',
  },
  viewOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  activeViewOptionText: {
    color: '#fff',
  },
  inactiveViewOptionText: {
    color: '#666',
  },
  tasksContainer: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  taskCard: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  taskStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    color: '#333',
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  taskDueDate: {
    fontSize: 12,
    color: '#888',
  },
  assignedBy: {
    fontSize: 12,
    color: '#888',
  },
  quickActionsContainer: {
    padding: 20,
    alignItems: 'center',
  },
  createTaskButton: {
    backgroundColor: '#007AFF',
    borderRadius: 25,
    paddingHorizontal: 30,
    paddingVertical: 12,
  },
  createTaskButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default TasksScreen;