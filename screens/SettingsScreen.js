import { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.settingRow}>
        <Text style={styles.settingText}>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: '#CBD5E1', true: '#93C5FD' }}
          thumbColor={notifications ? '#2563EB' : '#F8FAFC'}
        />
      </View>
      <View style={styles.settingRow}>
        <Text style={styles.settingText}>Dark mode</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#CBD5E1', true: '#93C5FD' }}
          thumbColor={darkMode ? '#2563EB' : '#F8FAFC'}
        />
      </View>
      <Text style={styles.note}>
        These switches demonstrate sample application settings.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  settingText: {
    fontSize: 16,
    color: '#334155',
  },
  note: {
    color: '#64748B',
    marginTop: 8,
  },
});
