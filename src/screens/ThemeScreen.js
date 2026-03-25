import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// 1. Import Ionicons
import Icon from 'react-native-vector-icons/Ionicons';
import useThemeStore from '../store/useThemeStore';

export default function ThemeScreen() {
  const isDarkMode = useThemeStore(state => state.isDarkMode);
  const toggleTheme = useThemeStore(state => state.toggleTheme);

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* 2. Replaced Emoji with Ionicons */}
      <View style={styles.iconContainer}>
        <Icon
          name={isDarkMode ? 'moon' : 'sunny'}
          size={80}
          color={theme.accent}
        />
      </View>

      <Text style={[styles.title, { color: theme.text }]}>
        {isDarkMode ? 'Dark Mode' : 'Light Mode'}
      </Text>

      <Text style={[styles.subtitle, { color: theme.subtext }]}>
        The app is currently using the{' '}
        <Text style={{ fontWeight: '700', color: theme.accent }}>
          {isDarkMode ? 'dark' : 'light'}
        </Text>{' '}
        theme.
      </Text>

      <TouchableOpacity
        style={[styles.toggleBtn, { backgroundColor: theme.accent }]}
        onPress={toggleTheme}
        activeOpacity={0.85}
      >
        <Text style={styles.toggleText}>
          Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const lightTheme = {
  background: '#FAFAFA',
  text: '#1A1A2E',
  subtext: '#666',
  accent: '#1A1A2E',
};

const darkTheme = {
  background: '#1A1A2E',
  text: '#F0F0F0',
  subtext: '#AAAACC',
  accent: '#7B8EFF',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
    maxWidth: 280,
  },
  toggleBtn: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  toggleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
