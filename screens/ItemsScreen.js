import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useInventory, getStatus } from '../context/InventoryContext';

const BADGE = {
  ok: { bg: '#dcfce7', fg: '#15803d', text: 'In stock' },
  low: { bg: '#fef3c7', fg: '#b45309', text: 'Low' },
  out: { bg: '#fee2e2', fg: '#b91c1c', text: 'Out' },
};

export default function ItemsScreen({ navigation }) {
  const { items, deleteItem, updateItem } = useInventory();
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          i.name.toLowerCase().includes(query.toLowerCase()) ||
          (i.category || '').toLowerCase().includes(query.toLowerCase())
      ),
    [items, query]
  );

  const confirmDelete = (item) =>
    Alert.alert('Delete item', `Burahin ang "${item.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteItem(item.id) },
    ]);

  const renderItem = ({ item }) => {
    const b = BADGE[getStatus(item)];
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('AddEditItem', { item })}
        onLongPress={() => confirmDelete(item)}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.meta}>
            {item.category} • ₱{Number(item.price).toLocaleString()}
          </Text>
          <View style={[styles.badge, { backgroundColor: b.bg }]}>
            <Text style={{ color: b.fg, fontSize: 12, fontWeight: '600' }}>{b.text}</Text>
          </View>
        </View>

        <View style={styles.qtyBox}>
          <TouchableOpacity
            onPress={() => updateItem(item.id, { quantity: Math.max(0, (Number(item.quantity) || 0) - 1) })}
          >
            <Ionicons name="remove-circle" size={30} color="#dc2626" />
          </TouchableOpacity>
          <Text style={styles.qty}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => updateItem(item.id, { quantity: (Number(item.quantity) || 0) + 1 })}>
            <Ionicons name="add-circle" size={30} color="#16a34a" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search item o category"
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Walang item. Pindutin ang + para magdagdag.</Text>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddEditItem')}>
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  search: {
    backgroundColor: '#fff', margin: 16, marginBottom: 0,
    borderRadius: 10, padding: 12, fontSize: 16,
  },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, padding: 14, marginBottom: 10,
  },
  name: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  meta: { color: '#64748b', marginTop: 2 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginTop: 6 },
  qtyBox: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qty: { fontSize: 18, fontWeight: '700', minWidth: 28, textAlign: 'center' },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 40 },
  fab: {
    position: 'absolute', right: 20, bottom: 24, width: 58, height: 58,
    borderRadius: 29, backgroundColor: '#1d3fd8', alignItems: 'center', justifyContent: 'center',
    elevation: 4,
  },
});
