import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Student } from '../types/UserTypes';

interface HomeScreenProps {
  user: Student;
  onQuickActionPress: (action: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, onQuickActionPress }) => {
  // Mock data for demonstration
  const attendanceData = {
    status: 'Present',
    date: 'Today'
  };

  const assignmentsDue = [
    { id: '1', title: 'Math Homework', dueDate: 'Tomorrow', class: 'Algebra II' },
    { id: '2', title: 'History Essay', dueDate: 'In 2 days', class: 'World History' },
  ];

  const nextClass = {
    subject: 'Physics',
    time: '10:30 AM',
    room: 'Room 204'
  };

  const announcements = [
    { id: '1', title: 'School Assembly', content: 'This Friday at 10 AM', date: 'Nov 28' },
    { id: '2', title: 'Library Closed', content: 'Renovation until Dec 5', date: 'Nov 27' },
  ];

  const quickActions = ['Join Class', 'Submit Work', 'Message Teacher', 'View Grades'];

  const renderAnnouncement = ({ item }: { item: any }) => (
    <View style={styles.announcementCard}>
      <Text style={styles.announcementTitle}>{item.title}</Text>
      <Text style={styles.announcementContent}>{item.content}</Text>
      <Text style={styles.announcementDate}>{item.date}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Greeting */}
      <View style={styles.greetingContainer}>
        <Text style={styles.greetingText}>
          Good morning, {user.name}
        </Text>
      </View>

      {/* Cards Section */}
      <View style={styles.cardsContainer}>
        {/* Attendance Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Attendance</Text>
          <Text style={styles.cardValue}>{attendanceData.status}</Text>
          <Text style={styles.cardSubtitle}>{attendanceData.date}</Text>
        </View>

        {/* Assignments Due Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Assignments Due</Text>
          <Text style={styles.cardValue}>{assignmentsDue.length}</Text>
          <FlatList
            data={assignmentsDue}
            renderItem={({ item }) => (
              <View style={styles.assignmentItem}>
                <Text style={styles.assignmentTitle}>{item.title}</Text>
                <Text style={styles.assignmentDue}>{item.dueDate}</Text>
              </View>
            )}
            keyExtractor={item => item.id}
          />
        </View>

        {/* Next Class Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Next Class</Text>
          <Text style={styles.cardValue}>{nextClass.subject}</Text>
          <Text style={styles.cardSubtitle}>{nextClass.time}</Text>
          <Text style={styles.cardSubtitle}>{nextClass.room}</Text>
        </View>
      </View>

      {/* Schedule Timeline */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Schedule</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.timelineContainer}>
            {[1, 2, 3, 4, 5].map((period) => (
              <View key={period} style={styles.timelineItem}>
                <Text style={styles.timelineTime}>Period {period}</Text>
                <Text style={styles.timelineClass}>Math</Text>
                <Text style={styles.timelineRoom}>Room 101</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Announcements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Announcements</Text>
        <FlatList
          data={announcements}
          renderItem={renderAnnouncement}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickActionButton}
              onPress={() => onQuickActionPress(action)}
            >
              <Text style={styles.quickActionText}>{action}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  greetingContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  greetingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    margin: 5,
    width: '45%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#888',
  },
  assignmentItem: {
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  assignmentTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  assignmentDue: {
    fontSize: 12,
    color: '#888',
  },
  section: {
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
  timelineContainer: {
    flexDirection: 'row',
  },
  timelineItem: {
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
    minWidth: 120,
  },
  timelineTime: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
  timelineClass: {
    marginTop: 5,
    color: '#333',
  },
  timelineRoom: {
    marginTop: 3,
    fontSize: 12,
    color: '#888',
  },
  announcementCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginRight: 10,
    width: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  announcementContent: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  announcementDate: {
    fontSize: 12,
    color: '#888',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  quickActionButton: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    marginBottom: 10,
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '500',
  },
});

export default HomeScreen;