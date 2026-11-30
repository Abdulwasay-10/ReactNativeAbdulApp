import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// One reusable button for every button in the app.
// variant="primary"  -> big blue button (Register / Log In)
// variant="outline"  -> white bordered button (Continue with Google / Facebook)
type CustomButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  icon?: React.ReactNode; // optional icon shown before the text
};

const CustomButton = ({
  title,
  onPress,
  variant = 'primary',
  icon,
}: CustomButtonProps) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.base, isPrimary ? styles.primary : styles.outline]}
    >
      <View style={styles.row}>
        {icon ? <View style={styles.iconBox}>{icon}</View> : null}
        <Text style={isPrimary ? styles.primaryText : styles.outlineText}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primary: {
    backgroundColor: '#1D61E7',
    shadowColor: '#253EA7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFF0F6',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    marginRight: 10,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  outlineText: {
    color: '#1A1C1E',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default CustomButton;
