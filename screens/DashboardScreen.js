import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const dashboardItems = [
  { title: 'Projects', value: '12', icon: 'folder' },
  { title: 'Tasks', value: '24', icon: 'checkbox' },
  { title: 'Completed', value: '18', icon: 'checkmark-circle' },
  { title: 'Pending', value: '6', icon: 'time' },
];

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Here is your application overview.</Text>

      <View style={styles.grid}>
        {dashboardItems.map((item) => (
          <View key={item.title} style={styles.card}>
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon} size={26} color="#2563EB" />
            </View>
            <Text style={styles.value}>{item.value}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  title: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 16,
    marginTop: 6,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 12,
  },
  cardTitle: {
    color: '#64748B',
    fontSize: 15,
  },
});
