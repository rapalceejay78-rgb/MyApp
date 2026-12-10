import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={44} color="#2563EB" />
      </View>
      <Text style={styles.name}>Juan Dela Cruz</Text>
      <Text style={styles.role}>React Native Developer</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="mail" size={20} color="#64748B" />
          <Text style={styles.label}>juan@example.com</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="call" size={20} color="#64748B" />
          <Text style={styles.label}>+63 900 000 0000</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="location" size={20} color="#64748B" />
          <Text style={styles.label}>Cebu, Philippines</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    padding: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 14,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  role: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 4,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    marginTop: 28,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  label: {
    marginLeft: 12,
    fontSize: 16,
    color: '#334155',
  },
});