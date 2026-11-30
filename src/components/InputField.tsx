import React, { useState } from 'react';
import {
  KeyboardTypeOptions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// One reusable input used on BOTH screens.
// Everything that changes between inputs comes in through props.
type InputFieldProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean; // true = password field (shows eye toggle)
  keyboardType?: KeyboardTypeOptions;
  rightIcon?: string; // e.g. calendar icon for date field
  leftAddon?: string; // e.g. country flag for phone field
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  rightIcon,
  leftAddon,
  autoCapitalize = 'none',
}: InputFieldProps) => {
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputBox}>
        {leftAddon ? (
          <View style={styles.leftAddon}>
            <Text style={styles.leftAddonText}>{leftAddon}</Text>
            <Text style={styles.chevron}>⌄</Text>
          </View>
        ) : null}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#A0A4AB"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />

        {secureTextEntry ? (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Text style={styles.icon}>{hidden ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        ) : rightIcon ? (
          <Text style={styles.icon}>{rightIcon}</Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    color: '#6C7278',
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF1F3',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    height: 46,
    shadowColor: '#E4E5E7',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.24,
    shadowRadius: 2,
    elevation: 1,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#1A1C1E',
    paddingVertical: 0,
  },
  leftAddon: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#EDF1F3',
    height: '100%',
  },
  leftAddonText: {
    fontSize: 16,
  },
  chevron: {
    fontSize: 12,
    color: '#6C7278',
    marginLeft: 4,
  },
  icon: {
    fontSize: 14,
    color: '#ACB5BB',
    marginLeft: 8,
  },
});

export default InputField;
