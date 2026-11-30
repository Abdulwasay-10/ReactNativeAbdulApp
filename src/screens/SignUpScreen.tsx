import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { User } from '../types';

type SignUpScreenProps = {
  users: User[];
  onRegister: (user: User) => void;
  goToLogin: () => void;
};

const SignUpScreen = ({ users, onRegister, goToLogin }: SignUpScreenProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert('Missing details', 'Full Name, Email and Password are required');
      return;
    }

    const alreadyExists = users.some(
      u => u.email.toLowerCase() === email.trim().toLowerCase(),
    );
    if (alreadyExists) {
      Alert.alert('Error', 'An account with this email already exists');
      return;
    }

    // Save the new user object into the array (lives in App.tsx)
    onRegister({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      dob,
      phone,
    });

    // clear the form, then App.tsx switches to the Login screen
    setFullName('');
    setEmail('');
    setDob('');
    setPhone('');
    setPassword('');
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity onPress={goToLogin} style={styles.back}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <InputField
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={setFullName}
        autoCapitalize="words"
      />
      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={setDob}
        rightIcon="📅"
      />
      <InputField
        label="Phone Number"
        placeholder="(454) 726-0592"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        leftAddon="🇬🇧"
      />
      <InputField
        label="Set Password"
        placeholder="*******"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={styles.buttonSpace}>
        <CustomButton title="Register" onPress={handleRegister} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={goToLogin}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 30,
  },
  back: {
    width: 32,
    marginBottom: 20,
  },
  backArrow: {
    fontSize: 22,
    color: '#1A1C1E',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1C1E',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12,
    color: '#6C7278',
    marginBottom: 24,
  },
  buttonSpace: {
    marginTop: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#6C7278',
  },
  link: {
    fontSize: 12,
    color: '#4D81E7',
    fontWeight: '600',
  },
});

export default SignUpScreen;
