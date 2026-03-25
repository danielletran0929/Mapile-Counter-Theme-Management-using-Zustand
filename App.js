import {
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
} from 'react-native';
import { useState } from 'react';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
// 1. Import the Icon library
import Icon from 'react-native-vector-icons/Ionicons';

import CounterScreen from './src/screens/CounterScreen';
import ThemeScreen from './src/screens/ThemeScreen';
import useThemeStore from './src/store/useThemeStore';

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const isDarkMode = useThemeStore(state => state.isDarkMode);
  const [activeTab, setActiveTab] = useState('counter');

  const bg = isDarkMode ? '#1A1A2E' : '#FAFAFA';
  const tabBarBg = isDarkMode ? '#0F0F1A' : '#FFFFFF';
  const activeColor = isDarkMode ? '#7B8EFF' : '#1A1A2E';
  const inactiveColor = isDarkMode ? '#555577' : '#AAAAAA';

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <View style={{ paddingTop: safeAreaInsets.top }} />

      <View style={{ flex: 1 }}>
        {activeTab === 'counter' ? <CounterScreen /> : <ThemeScreen />}
      </View>

      {/* Tab Bar */}
      <View
        style={[
          styles.tabBar,
          {
            backgroundColor: tabBarBg,
            paddingBottom: safeAreaInsets.bottom || 12,
            borderTopColor: isDarkMode ? '#2A2A3E' : '#E0E0E0',
          },
        ]}
      >
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('counter')}
        >
          {/* 2. Replaced Emoji with Ionicons */}
          <Icon
            name={activeTab === 'counter' ? 'calculator' : 'calculator-outline'}
            size={24}
            color={activeTab === 'counter' ? activeColor : inactiveColor}
          />
          <Text
            style={[
              styles.tabLabel,
              {
                color: activeTab === 'counter' ? activeColor : inactiveColor,
                fontWeight: activeTab === 'counter' ? '700' : '400',
              },
            ]}
          >
            Counter
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('theme')}
        >
          {/* 3. Replaced Emoji with Ionicons */}
          <Icon
            name={
              activeTab === 'theme' ? 'color-palette' : 'color-palette-outline'
            }
            size={24}
            color={activeTab === 'theme' ? activeColor : inactiveColor}
          />
          <Text
            style={[
              styles.tabLabel,
              {
                color: activeTab === 'theme' ? activeColor : inactiveColor,
                fontWeight: activeTab === 'theme' ? '700' : '400',
              },
            ]}
          >
            Theme
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
  },
});

export default App;
