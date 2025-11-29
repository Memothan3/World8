import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { UserRole } from '../types/UserTypes';

interface BottomTabNavigatorProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
}

const BottomTabNavigator: React.FC<BottomTabNavigatorProps> = ({ 
  activeTab, 
  setActiveTab, 
  userRole 
}) => {
  // Define tabs based on user role
  const getTabs = () => {
    switch(userRole) {
      case 'student':
        return ['Home', 'Classes', 'Messages', 'Tasks', 'Profile'];
      case 'teacher':
        return ['Dashboard', 'Classes', 'Messages', 'Tasks', 'Profile'];
      case 'parent':
        return ['Dashboard', 'Progress', 'Messages', 'Payments', 'Profile'];
      case 'admin':
        return ['Dashboard', 'Users', 'Classes', 'Messages', 'Reports'];
      default:
        return ['Home', 'Classes', 'Messages', 'Tasks', 'Profile'];
    }
  };

  const tabs = getTabs();

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              activeTab === tab ? styles.activeTab : styles.inactiveTab
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab ? styles.activeTabText : styles.inactiveTabText
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  inactiveTab: {
    borderBottomWidth: 0,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#007AFF',
  },
  inactiveTabText: {
    color: '#8E8E93',
  },
});

export default BottomTabNavigator;