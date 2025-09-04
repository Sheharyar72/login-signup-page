import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import auth from '@react-native-firebase/auth';
import { styles } from '../styles';

export default function HomeScreen() {
  const user = auth().currentUser;

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            auth()
              .signOut()
              .then(() => console.log('User signed out!'));
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.welcomeHeader}>
        <Text style={styles.title}>Welcome to Scale</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.label}>Logged in as:</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
        <Text style={styles.userId}>User ID: {user?.uid.substring(0, 8)}...</Text>
      </View>

      <View style={styles.features}>
        <TouchableOpacity style={styles.featureButton}>
          <Ionicons name="person-outline" size={20} color="white" />
          <Text style={styles.featureText}>Profile Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureButton}>
          <Ionicons name="settings-outline" size={20} color="white" />
          <Text style={styles.featureText}>App Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureButton}>
          <Ionicons name="help-circle-outline" size={20} color="white" />
          <Text style={styles.featureText}>Help & Support</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}