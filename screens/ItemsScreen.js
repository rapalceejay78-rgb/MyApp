import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useInventory, getStatus } from '../context/InventoryContext';
import { useTheme } from '../context/ThemeContext';
import { confirm } from '../utils/helpers';

const BADGE = {
  ok: { bg: '#dcfce7', fg: '#15803d', text: 'In stock' },
  low: { bg: '#fef3c7', fg: '#b45309', text: 'Low' },
  out: { bg: '#fee2e2', fg: '#b91c1c', text: 'Out' },
};

export default function ItemsScreen({ navigation }) {
  const { items, deleteItem, updateItem, money } = useInventory();
  const { colors: c } = useTheme();
  const s = useMemo(() => makeStyles(c), [c]);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [status, setStatus] = useState('all');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))],
    [items]
  );

  const filtered = useMemo(
    () =>
      items.filter((i) => {
        const q = query.toLowerCase();
        const matchText = i.name.toLowerCase().includes(q) || (i.category || '').toLowerCase().includes(q);
        const matchCat = cat === 'All' || i.category === cat;
        const matchStatus = status === 'all' || getStatus(i) === status;
        return matchText && matchCat && matchStatus;
      }),
    [items, query, cat, status]
  );

  const Chip = ({ label, active, onPress }) => (
    <TouchableOpacity onPress={onPress} style={[s.chip, active && s.chipActive]}>
      <Text style={[s.chipText, active && { color: '#fff' }]}>{label}</Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => {
    const b = BADGE[getStatus(item)];
    return (
      <TouchableOpacity
        style={s.card}
        onPress={() => navigation.navigate('AddEditItem', { item })}
        onLongPress={() => confirm('Delete item', `Delete "${item.name}"?`, () => deleteItem(item.id))}
      >
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{item.name}</Text>
          <Text style={s.meta}>{item.category} • {money(item.price)}</Text>
          <View style={[s.badge, { backgroundColor: b.bg }]}>
            <Text style={{ color: b.fg, fontSize: 12, fontWeight: '600' }}>{b.text}</Text>
          </View>
        </View>

        <View style={s.qtyBox}>
          <TouchableOpacity onPress={() => updateItem(item.id, { quantity: Math.max(0, (Number(item.quantity) || 0) - 1) })}>
            <Ionicons name="remove-circle" size={30} color="#dc2626" />
          </TouchableOpacity>
          <Text style={s.qty}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => updateItem(item.id, { quantity: (Number(item.quantity) || 0) + 1 })}>
            <Ionicons name="add-circle" size={30} color="#16a34a" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={s.container}>
      <TextInput
        style={s.search}
        placeholder="Search item or category"
        placeholderTextColor={c.sub}
        value={query}
        onChangeText={setQuery}
      />

      <View style={{ height: 44 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chipRow}>
          {categories.map((k) => (
            <Chip key={k} label={k} active={cat === k} onPress={() => setCat(k)} />
          ))}
        </ScrollView>
      </View>
      <View style={{ height: 44 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chipRow}>
          {[['all', 'All'], ['ok', 'In stock'], ['low', 'Low'], ['out', 'Out']].map(([k, l]) => (
            <Chip key={k} label={l} active={status === k} onPress={() => setStatus(k)} />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={<Text style={s.empty}>No items. Press + to add one.</Text>}
      />

      <TouchableOpacity style={s.fab} onPress={() => navigation.navigate('AddEditItem')}>
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    search: {
      backgroundColor: c.input, color: c.text, margin: 16, marginBottom: 8,
      borderRadius: 10, padding: 12, fontSize: 16,
    },
    chipRow: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
    chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: c.card, borderWidth: 1, borderColor: c.border },
    chipActive: { backgroundColor: c.primary, borderColor: c.primary },
    chipText: { color: c.text, fontWeight: '600' },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: c.card, borderRadius: 12, padding: 14, marginBottom: 10 },
    name: { fontSize: 16, fontWeight: '700', color: c.text },
    meta: { color: c.sub, marginTop: 2 },
    badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginTop: 6 },
    qtyBox: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    qty: { fontSize: 18, fontWeight: '700', minWidth: 28, textAlign: 'center', color: c.text },
    empty: { textAlign: 'center', color: c.sub, marginTop: 40 },
    fab: {
      position: 'absolute', right: 20, bottom: 24, width: 58, height: 58, borderRadius: 29,
      backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center', elevation: 4,
    },
  });
