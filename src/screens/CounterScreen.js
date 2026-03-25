import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import useCounterStore from '../store/useCounterStore';
import useThemeStore from '../store/useThemeStore';

export default function CounterScreen() {
  // Counter state — selective subscriptions
  const count = useCounterStore(state => state.count);
  const increase = useCounterStore(state => state.increase);
  const decrease = useCounterStore(state => state.decrease);
  const reset = useCounterStore(state => state.reset);

  // Theme state — selective subscription
  const isDarkMode = useThemeStore(state => state.isDarkMode);

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Counter</Text>

      <View style={[styles.countBox, { backgroundColor: theme.circle }]}>
        <Text style={[styles.countText, { color: theme.countText }]}>
          {count}
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.decreaseBtn]}
          onPress={decrease}
        >
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: theme.resetBtn,
              borderColor: theme.resetBorder,
              borderWidth: 1,
            },
          ]}
          onPress={reset}
        >
          <Text style={[styles.resetText, { color: theme.text }]}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.increaseBtn]}
          onPress={increase}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const lightTheme = {
  background: '#F5F5F5',
  text: '#1A1A2E',
  circle: '#1A1A2E',
  countText: '#FFFFFF',
  resetBtn: '#ECF0F1',
  resetBorder: '#BDC3C7',
};

const darkTheme = {
  background: '#1A1A2E',
  text: '#F0F0F0',
  circle: '#7B8EFF',
  countText: '#FFFFFF',
  resetBtn: '#2A2A3E',
  resetBorder: '#444466',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 32,
    letterSpacing: 1,
  },
  countBox: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  countText: {
    fontSize: 52,
    fontWeight: '800',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  decreaseBtn: {
    backgroundColor: '#E74C3C',
  },
  increaseBtn: {
    backgroundColor: '#2ECC71',
  },
  buttonText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 32,
  },
  resetText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
