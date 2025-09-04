import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { styles } from '../styles';
import { RootStackParamList } from '../types';
import auth from '@react-native-firebase/auth';

type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setMsg('Please enter both email and password');
      return;
    }

    setLoading(true);
    setMsg('');

    try {
      await auth().signInWithEmailAndPassword(email.trim(), password);
      setMsg('Logged in successfully!');
      
    } catch (error: any) {
      let errorMsg = 'Login failed';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMsg = 'No user found with this email address';
          break;
        case 'auth/wrong-password':
          errorMsg = 'Incorrect password';
          break;
        case 'auth/invalid-email':
          errorMsg = 'Invalid email address';
          break;
        case 'auth/user-disabled':
          errorMsg = 'This account has been disabled';
          break;
        case 'auth/too-many-requests':
          errorMsg = 'Too many failed attempts. Try again later';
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
        onPress={() => navigation.navigate('Signup')}
      >
        <Ionicons name="arrow-back" size={20} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Log in to Scale</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="hello@company.com"
        placeholderTextColor="gray"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />

      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordRow}>
        <TextInput
          placeholder="Your password"
          placeholderTextColor="gray"
          secureTextEntry={!showPassword}
          style={styles.inputField}
          value={password}
          onChangeText={setPassword}
          autoComplete="password"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons 
            name={showPassword ? "eye-off" : "eye"} 
            size={20} 
            color="white" 
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity>
        <Text style={styles.link}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]} 
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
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

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>OR</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons style={styles.iconLeft} name="logo-apple" size={20} color="white" />
        <Text style={styles.socialText}>Continue with Apple</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons style={styles.iconLeft} name="logo-google" size={20} color="white" />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      <Text style={styles.cookies}>
        Scale uses cookies for analytics, personalized content and ads. By using Scale's services you agree to this use of cookies.{' '}
        <Text style={{ color: 'white', textDecorationLine: 'underline', fontFamily: 'pItalic' }}>
          Learn more
        </Text>
      </Text>
    </View>
  );
}