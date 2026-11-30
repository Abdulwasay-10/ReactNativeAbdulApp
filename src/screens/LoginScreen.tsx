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

type LoginScreenProps = {
  users: User[];
  goToSignUp: () => void;
};

const LoginScreen = ({ users, goToSignUp }: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Match entered email + password against the users array
    const found = users.find(
      u =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );

    if (found) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* Logo */}
      <View style={styles.logoRow}>
        <View style={styles.logoIcon}>
          <Text style={styles.logoIconText}>✚</Text>
        </View>
        <Text style={styles.logoText}>Logoipsum</Text>
      </View>

      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>
        Enter your email and password to log in
      </Text>

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Password"
        placeholder="*******"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.forgot}
        onPress={() =>
          Alert.alert('Forgot Password', 'Password reset is not available yet')
        }
      >
        <Text style={styles.link}>Forgot Password ?</Text>
      </TouchableOpacity>

      <CustomButton title="Log In" onPress={handleLogin} />

      {/* "Or" divider */}
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

      <CustomButton
        title="Continue with Google"
        variant="outline"
        icon={<Text style={styles.googleIcon}>G</Text>}
        onPress={() => Alert.alert('Google', 'Google sign-in coming soon')}
      />
      <CustomButton
        title="Continue with Facebook"
        variant="outline"
        icon={
          <View style={styles.fbCircle}>
            <Text style={styles.fbText}>f</Text>
          </View>
        }
        onPress={() => Alert.alert('Facebook', 'Facebook sign-in coming soon')}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={goToSignUp}>
          <Text style={styles.link}>Sign Up</Text>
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
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoIcon: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: '#375DFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  logoIconText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1C1E',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1C1E',
    lineHeight: 40,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 12,
    color: '#6C7278',
    marginBottom: 24,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: -2,
    marginBottom: 20,
  },
  link: {
    fontSize: 12,
    color: '#4D81E7',
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDF1F3',
  },
  orText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: '#6C7278',
  },
  googleIcon: {
    fontSize: 16,
    fontWeight: '800',
    color: '#4285F4',
  },
  fbCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#1877F2',
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
  },
  fbText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: -2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  footerText: {
    fontSize: 12,
    color: '#6C7278',
  },
});

export default LoginScreen;
