import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useInventory } from '../context/InventoryContext';
import { useTheme } from '../context/ThemeContext';
import { confirm, fmtDate } from '../utils/helpers';

const TYPES = {
  in: { icon: 'arrow-down-circle', color: '#16a34a', text: 'Stock in' },
  out: { icon: 'arrow-up-circle', color: '#dc2626', text: 'Stock out' },
  add: { icon: 'add-circle', color: '#4f6bff', text: 'Item added' },
  edit: { icon: 'create', color: '#d97706', text: 'Item edited' },
  delete: { icon: 'trash', color: '#64748b', text: 'Item deleted' },
};

export default function HistoryScreen() {
  const { history, clearHistory } = useInventory();
  const { colors: c } = useTheme();
  const s = useMemo(() => makeStyles(c), [c]);
  const [filter, setFilter] = useState('all');

  const data = history.filter((h) => filter === 'all' || h.type === filter);

  return (
    <View style={s.container}>
      <View style={s.chipRow}>
        {[['all', 'All'], ['in', 'Stock in'], ['out', 'Stock out']].map(([k, l]) => (
          <TouchableOpacity key={k} onPress={() => setFilter(k)} style={[s.chip, filter === k && s.chipActive]}>
            <Text style={[s.chipText, filter === k && { color: '#fff' }]}>{l}</Text>
          </TouchableOpacity>
        ))}
        <View style={{ flex: 1 }} />
        {history.length > 0 && (
          <TouchableOpacity onPress={() => confirm('Clear history', 'Delete the entire history?', clearHistory, 'Clear')}>
            <Text style={{ color: '#dc2626', fontWeight: '600' }}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={data}
        keyExtractor={(h) => h.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={s.empty}>No stock movements yet. Use +/− in Items.</Text>}
        renderItem={({ item: h }) => {
          const t = TYPES[h.type];
          const isMove = h.type === 'in' || h.type === 'out';
          return (
            <View style={s.row}>
              <Ionicons name={t.icon} size={28} color={t.color} style={{ marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={s.name}>{h.itemName}</Text>
                <Text style={s.sub}>{fmtDate(h.date)}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: t.color, fontWeight: '700' }}>
                  {isMove ? `${h.type === 'in' ? '+' : '-'}${h.qty}` : t.text}
                </Text>
                {isMove && <Text style={s.sub}>Remaining: {h.after}</Text>}
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    chipRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 16, paddingBottom: 0 },
    chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: c.card, borderWidth: 1, borderColor: c.border },
    chipActive: { backgroundColor: c.primary, borderColor: c.primary },
    chipText: { color: c.text, fontWeight: '600' },
    row: { flexDirection: 'row', alignItems: 'center', backgroundColor: c.card, borderRadius: 12, padding: 14, marginBottom: 10 },
    name: { fontWeight: '700', color: c.text },
    sub: { color: c.sub, fontSize: 12, marginTop: 2 },
    empty: { textAlign: 'center', color: c.sub, marginTop: 40 },
  });