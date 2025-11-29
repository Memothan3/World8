import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Student, Teacher, Parent, Admin, UserRole } from '../types/UserTypes';

interface ProfileScreenProps {
  userRole: UserRole;
  user: Student | Teacher | Parent | Admin;
  onSettingsPress: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ 
  userRole, 
  user, 
  onSettingsPress 
}) => {
  // Render profile info based on user role
  const renderProfileInfo = () => {
    switch(userRole) {
      case 'student':
        const student = user as Student;
        return (
          <>
            <Text style={styles.infoLabel}>Student ID</Text>
            <Text style={styles.infoValue}>{student.studentId}</Text>
            <Text style={styles.infoLabel}>Grade</Text>
            <Text style={styles.infoValue}>{student.grade}</Text>
            {student.linkedParentId && (
              <>
                <Text style={styles.infoLabel}>Linked Parent</Text>
                <Text style={styles.infoValue}>Connected</Text>
              </>
            )}
          </>
        );
      case 'teacher':
        const teacher = user as Teacher;
        return (
          <>
            <Text style={styles.infoLabel}>Subjects</Text>
            <Text style={styles.infoValue}>{teacher.subjects.join(', ')}</Text>
            {teacher.contactInfo && (
              <>
                <Text style={styles.infoLabel}>Contact</Text>
                <Text style={styles.infoValue}>{teacher.contactInfo}</Text>
              </>
            )}
          </>
        );
      case 'parent':
        const parent = user as Parent;
        return (
          <>
            <Text style={styles.infoLabel}>Linked Children</Text>
            <Text style={styles.infoValue}>{parent.linkedChildren.length} students</Text>
          </>
        );
      case 'admin':
        const admin = user as Admin;
        return (
          <>
            <Text style={styles.infoLabel}>Permissions</Text>
            <Text style={styles.infoValue}>{admin.permissions.join(', ')}</Text>
          </>
        );
      default:
        return null;
    }
  };

  // Render achievements for students
  const renderAchievements = () => {
    if (userRole === 'student') {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsContainer}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>📚</Text>
              <Text style={styles.badgeLabel}>Top Student</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>💯</Text>
              <Text style={styles.badgeLabel}>Perfect Score</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>📅</Text>
              <Text style={styles.badgeLabel}>Perfect Attendance</Text>
            </View>
          </View>
        </View>
      );
    }
    return null;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/100' }} 
          style={styles.avatar} 
        />
        <Text style={styles.profileName}>{user.name}</Text>
        <Text style={styles.roleTag}>{userRole.charAt(0).toUpperCase() + userRole.slice(1)}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Profile Information</Text>
        <View style={styles.infoContainer}>
          {renderProfileInfo()}
        </View>
      </View>

      {renderAchievements()}

      <View style={styles.settingsSection}>
        <TouchableOpacity style={styles.settingItem} onPress={onSettingsPress}>
          <Text style={styles.settingText}>Notifications</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem} onPress={onSettingsPress}>
          <Text style={styles.settingText}>Theme</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem} onPress={onSettingsPress}>
          <Text style={styles.settingText}>Logout</Text>
          <Text style={styles.arrow}>›</Text>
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
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  roleTag: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  infoSection: {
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
    marginBottom: 15,
    color: '#333',
  },
  infoContainer: {
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  achievementsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  badge: {
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 24,
  },
  badgeLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  settingsSection: {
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
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingText: {
    fontSize: 16,
    color: '#333',
  },
  arrow: {
    fontSize: 18,
    color: '#888',
  },
});

export default ProfileScreen;