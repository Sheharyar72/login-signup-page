import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { styles } from '../styles';
import { RootStackParamList } from './types';
import auth from '@react-native-firebase/auth';

type SignupProps = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export default function SignupScreen({ navigation }: SignupProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSignup = async () => {
    if (!email.trim()) {
      setMsg('Please enter your email address');
      return;
    }

    if (!validateEmail(email.trim())) {
      setMsg('Please enter a valid email address');
      return;
    }

    if (!password) {
      setMsg('Please enter a password');
      return;
    }

    if (password.length < 6) {
      setMsg('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setMsg('Passwords do not match');
      return;
    }

    setLoading(true);
    setMsg('');

    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email.trim(), password);
      
      // Optionally update the user's display name
      await userCredential.user.updateProfile({
        displayName: email.split('@')[0], // Use part before @ as display name
      });

      setMsg('Account created successfully!');
      
      // Navigation will be handled automatically by App.tsx auth state listener
    } catch (error: any) {
      let errorMsg = 'Account creation failed';
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMsg = 'An account with this email already exists';
          break;
        case 'auth/invalid-email':
          errorMsg = 'Invalid email address';
          break;
        case 'auth/weak-password':
          errorMsg = 'Password is too weak. Use at least 6 characters';
          break;
        case 'auth/network-request-failed':
          errorMsg = 'Network error. Please check your connection';
          break;
        default:
          errorMsg = error.message;
      }
      
      setMsg(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="default" />
      <TouchableOpacity
        style={styles.backCircle}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={20} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Get your free account</Text>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons style={styles.iconLeft} name="logo-apple" size={20} color="white" />
        <Text style={styles.socialText}>Continue with Apple</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons style={styles.iconLeft} name="logo-google" size={20} color="white" />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>OR</Text>
        <View style={styles.line} />
      </View>

      <Text style={styles.label}>
        Work Email <Text style={styles.star}>*</Text>
      </Text>
      <TextInput
        placeholder="hello@company.com"
        placeholderTextColor="gray"
        style={styles.signupInput}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />

      <Text style={styles.label}>
        Password <Text style={styles.star}>*</Text>
      </Text>
      <View style={styles.passwordRow}>
        <TextInput
          placeholder="Create a password (min 6 characters)"
          placeholderTextColor="gray"
          secureTextEntry={!showPassword}
          style={styles.inputField}
          value={password}
          onChangeText={setPassword}
          autoComplete="new-password"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons 
            name={showPassword ? "eye-off" : "eye"} 
            size={20} 
            color="white" 
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>
        Confirm Password <Text style={styles.star}>*</Text>
      </Text>
      <TextInput
        placeholder="Confirm your password"
        placeholderTextColor="gray"
        secureTextEntry={!showPassword}
        style={styles.signupInput}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        autoComplete="new-password"
      />

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]} 
        onPress={handleSignup}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Create Account</Text>
        )}
      </TouchableOpacity>

      {msg ? (
        <Text style={{
          color: msg.includes('successfully') ? '#4CAF50' : '#FF6B6B',
          marginTop: 10,
          textAlign: 'center',
          fontFamily: 'pItalic'
        }}>
          {msg}
        </Text>
      ) : null}

      <Text style={styles.footer}>
        Already have an account{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
          Login
        </Text>
      </Text>
    </View>
  );
}