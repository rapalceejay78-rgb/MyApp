import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useInventory, getStatus } from '../context/InventoryContext';

const Card = ({ icon, color, value, label }) => (
  <View style={styles.card}>
    <View style={[styles.iconWrap, { backgroundColor: color + '22' }]}>
      <Ionicons name={icon} size={22} color={color} />
    </View>
    <Text style={styles.value}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

export default function DashboardScreen() {
  const { items } = useInventory();

  const total = items.length;
  const inStock = items.filter((i) => getStatus(i) === 'ok').length;
  const low = items.filter((i) => getStatus(i) === 'low');
  const out = items.filter((i) => getStatus(i) === 'out').length;
  const totalValue = items.reduce((sum, item) => {
    const quantity = Number(item.quantity) || 0;
    const price = Number(item.price) || 0;
    return sum + quantity * price;
  }, 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Inventory overview</Text>
      <Text style={styles.sub}>Total stock value: ₱{totalValue.toLocaleString()}</Text>

      <View style={styles.grid}>
        <Card icon="cube" color="#1d3fd8" value={total} label="Total Items" />
        <Card icon="checkmark-circle" color="#16a34a" value={inStock} label="In Stock" />
        <Card icon="warning" color="#d97706" value={low.length} label="Low Stock" />
        <Card icon="close-circle" color="#dc2626" value={out} label="Out of Stock" />
      </View>

      <Text style={styles.section}>Needs restock</Text>
      {low.length === 0 ? (
        <Text style={styles.empty}>Walang low stock na item.</Text>
      ) : (
        low.map((i) => (
          <View key={i.id} style={styles.row}>
            <Text style={styles.rowName}>{i.name}</Text>
            <Text style={styles.rowQty}>
              {i.quantity} / min {i.minStock}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  title: { fontSize: 24, fontWeight: '700', color: '#0f172a' },
  sub: { color: '#475569', marginTop: 4, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 14, padding: 16 },
  iconWrap: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 28, fontWeight: '700', marginTop: 12, color: '#0f172a' },
  label: { color: '#64748b' },
  section: { fontSize: 18, fontWeight: '700', marginTop: 24, marginBottom: 8, color: '#0f172a' },
  empty: { color: '#64748b' },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 8,
  },
  rowName: { fontWeight: '600', color: '#0f172a' },
  rowQty: { color: '#d97706', fontWeight: '600' },
});
