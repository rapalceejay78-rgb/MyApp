import React, { useMemo, useState } from 'react';
import { View, Text, Switch, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useInventory } from '../context/InventoryContext';
import { useTheme } from '../context/ThemeContext';
import { confirm, exportItemsCsv, notify } from '../utils/helpers';

export default function SettingsScreen() {
  const { items, settings, updateSettings, clearAll } = useInventory();
  const { dark, setDarkMode, colors: c } = useTheme();
  const s = useMemo(() => makeStyles(c), [c]);
  const [minText, setMinText] = useState(String(settings.defaultMin));

  return (
    <ScrollView style={s.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={s.title}>Settings</Text>

      <View style={s.row}>
        <Text style={s.text}>Dark mode</Text>
        <Switch value={dark} onValueChange={setDarkMode} />
      </View>

      <View style={s.box}>
        <Text style={s.text}>Currency</Text>
        <View style={s.chips}>
          {['₱', '$', '€', '¥'].map((cur) => (
            <TouchableOpacity
              key={cur}
              onPress={() => updateSettings({ currency: cur })}
              style={[s.chip, settings.currency === cur && s.chipActive]}
            >
              <Text style={[s.chipText, settings.currency === cur && { color: '#fff' }]}>{cur}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={s.box}>
        <Text style={s.text}>Default minimum stock (for new items)</Text>
        <TextInput
          style={s.input}
          value={minText}
          keyboardType="numeric"
          onChangeText={(t) => {
            setMinText(t);
            updateSettings({ defaultMin: parseInt(t, 10) || 0 });
          }}
        />
      </View>

      <TouchableOpacity
        style={s.btn}
        onPress={() =>
          items.length ? exportItemsCsv(items) : notify('No items', 'There are no items to export.')
        }
      >
        <Text style={s.btnText}>Export items (CSV)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.btn, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#dc2626' }]}
        onPress={() => confirm('Clear all data', 'This will delete all items and history.', clearAll, 'Clear all')}
      >
        <Text style={[s.btnText, { color: '#dc2626' }]}>Clear all data</Text>
      </TouchableOpacity>

      <Text style={s.version}>Inventory App v1.0 • {items.length} items</Text>
    </ScrollView>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    title: { fontSize: 24, fontWeight: '700', color: c.text, marginBottom: 16 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: c.card, padding: 16, borderRadius: 12, marginBottom: 12 },
    box: { backgroundColor: c.card, padding: 16, borderRadius: 12, marginBottom: 12 },
    text: { color: c.text, fontWeight: '600' },
    chips: { flexDirection: 'row', gap: 8, marginTop: 10 },
    chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: c.border },
    chipActive: { backgroundColor: c.primary, borderColor: c.primary },
    chipText: { color: c.text, fontWeight: '700' },
    input: { backgroundColor: c.input, color: c.text, borderRadius: 10, padding: 12, fontSize: 16, marginTop: 10 },
    btn: { backgroundColor: c.primary, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
    btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
    version: { textAlign: 'center', color: c.sub, marginTop: 24 },
  });