import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Message, UserRole } from '../types/UserTypes';

interface MessagesScreenProps {
  userRole: UserRole;
  messages: Message[];
  onMessagePress: (messageId: string) => void;
}

const MessagesScreen: React.FC<MessagesScreenProps> = ({ 
  userRole, 
  messages, 
  onMessagePress 
}) => {
  // Get sections based on user role
  const getSections = () => {
    switch(userRole) {
      case 'student':
        return ['School Announcements', 'Teacher Chats', 'Classmate Chats'];
      case 'teacher':
        return ['School Announcements', 'Class Chats', 'Parent Contacts'];
      case 'parent':
        return ['School Announcements', 'Teacher Chats', 'Meeting Invites'];
      case 'admin':
        return ['System Messages', 'Broadcasts', 'User Requests'];
      default:
        return ['School Announcements', 'Chats'];
    }
  };

  const sections = getSections();

  const renderMessageItem = ({ item }: { item: Message }) => (
    <TouchableOpacity 
      style={styles.messageCard} 
      onPress={() => onMessagePress(item.id)}
    >
      <View style={styles.messageHeader}>
        <Text style={styles.senderName}>Sender Name</Text>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>
      <Text style={styles.messageContent} numberOfLines={2}>
        {item.content}
      </Text>
      {!item.read && <View style={styles.unreadIndicator} />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
      </View>

      {/* Message Sections */}
      {sections.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionTitle}>{section}</Text>
          <FlatList
            data={messages.filter(msg => 
              section === 'School Announcements' ? msg.type === 'announcement' : 
              section === 'Teacher Chats' || section === 'Teacher Chats' ? msg.senderId.includes('teacher') : 
              section === 'Classmate Chats' ? msg.senderId.includes('student') && !msg.senderId.includes('teacher') :
              section === 'Parent Contacts' ? msg.senderId.includes('parent') :
              section === 'Meeting Invites' ? msg.type === 'invitation' :
              true
            )}
            renderItem={renderMessageItem}
            keyExtractor={(item, idx) => `${section}-${idx}`}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      ))}

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <TouchableOpacity style={styles.composeButton}>
          <Text style={styles.composeButtonText}>Compose</Text>
        </TouchableOpacity>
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
  messageCard: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  messageHeader: {
    flex: 1,
  },
  senderName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  messageContent: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginLeft: 10,
  },
  quickActionsContainer: {
    padding: 20,
    alignItems: 'center',
  },
  composeButton: {
    backgroundColor: '#007AFF',
    borderRadius: 25,
    paddingHorizontal: 30,
    paddingVertical: 12,
  },
  composeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MessagesScreen;