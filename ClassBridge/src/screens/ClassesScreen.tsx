import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Class, UserRole } from '../types/UserTypes';

interface ClassesScreenProps {
  userRole: UserRole;
  classes: Class[];
  onClassPress: (classId: string) => void;
}

const ClassesScreen: React.FC<ClassesScreenProps> = ({ 
  userRole, 
  classes, 
  onClassPress 
}) => {
  const renderClassItem = ({ item }: { item: Class }) => (
    <TouchableOpacity 
      style={styles.classCard} 
      onPress={() => onClassPress(item.id)}
    >
      <Text style={styles.classSubject}>{item.subject}</Text>
      <Text style={styles.classDetails}>
        {userRole === 'student' 
          ? `Teacher: ${item.teacherId}` 
          : `Students: ${item.students.length}`}
      </Text>
      <Text style={styles.classSchedule}>
        {item.schedule.day} at {item.schedule.startTime}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {userRole === 'teacher' ? 'My Classes' : 'My Subjects'}
        </Text>
      </View>

      {/* Weekly Grid Schedule */}
      <View style={styles.scheduleContainer}>
        <Text style={styles.sectionTitle}>Weekly Schedule</Text>
        <View style={styles.weeklyGrid}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <View key={index} style={styles.dayColumn}>
              <Text style={styles.dayLabel}>{day}</Text>
              <View style={styles.dayClasses}>
                {classes
                  .filter(cls => cls.schedule.day === day.substring(0, 3))
                  .map(cls => (
                    <View key={cls.id} style={styles.classTimeSlot}>
                      <Text style={styles.classTime}>{cls.schedule.startTime}</Text>
                      <Text style={styles.classSubjectSmall}>{cls.subject}</Text>
                    </View>
                  ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Classes List */}
      <View style={styles.classesListContainer}>
        <Text style={styles.sectionTitle}>
          {userRole === 'teacher' ? 'All Classes' : 'Subjects'}
        </Text>
        <FlatList
          data={classes}
          renderItem={renderClassItem}
          keyExtractor={item => item.id}
        />
      </View>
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
  scheduleContainer: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  weeklyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 2,
  },
  dayLabel: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  dayClasses: {
    width: '100%',
  },
  classTimeSlot: {
    backgroundColor: '#e3f2fd',
    borderRadius: 5,
    padding: 5,
    marginBottom: 5,
  },
  classTime: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  classSubjectSmall: {
    fontSize: 11,
    color: '#333',
  },
  classesListContainer: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  classCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  classSubject: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  classDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  classSchedule: {
    fontSize: 12,
    color: '#888',
  },
});

export default ClassesScreen;