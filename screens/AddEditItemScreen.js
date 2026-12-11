import React, { useState, useLayoutEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { useInventory } from '../context/InventoryContext';

const Field = ({ label, ...props }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput style={styles.input} {...props} />
  </View>
);

export default function AddEditItemScreen({ navigation, route }) {
  const existing = route.params?.item;
  const { addItem, updateItem, deleteItem } = useInventory();

  const [name, setName] = useState(existing?.name ?? '');
  const [category, setCategory] = useState(existing?.category ?? '');
  const [quantity, setQuantity] = useState(String(existing?.quantity ?? ''));
  const [price, setPrice] = useState(String(existing?.price ?? ''));
  const [minStock, setMinStock] = useState(String(existing?.minStock ?? '5'));

  useLayoutEffect(() => {
    navigation.setOptions({ title: existing ? 'Edit Item' : 'Add Item' });
  }, [navigation, existing]);

  const save = () => {
    if (!name.trim()) return Alert.alert('Kulang', 'Lagyan ng pangalan ang item.');
    if (!/^\d+$/.test(quantity.trim())) {
      return Alert.alert('Invalid quantity', 'Quantity must be a whole number of zero or greater.');
    }
    if (!/^(?:\d+|\d*\.\d+)$/.test(price.trim())) {
      return Alert.alert('Invalid price', 'Price must be zero or greater.');
    }
    if (!/^\d+$/.test(minStock.trim())) {
      return Alert.alert('Invalid minimum stock', 'Minimum stock must be a whole number of zero or greater.');
    }
    const parsedQuantity = Number(quantity);
    const parsedPrice = Number(price);
    const parsedMinStock = Number(minStock);
    if (!Number.isFinite(parsedQuantity) || parsedQuantity < 0) {
      return Alert.alert('Invalid quantity', 'Quantity must be zero or greater.');
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return Alert.alert('Invalid price', 'Price must be zero or greater.');
    }
    if (!Number.isFinite(parsedMinStock) || parsedMinStock < 0) {
      return Alert.alert('Invalid minimum stock', 'Minimum stock must be zero or greater.');
    }
    const data = {
      name: name.trim(),
      category: category.trim() || 'General',
      quantity: parsedQuantity,
      price: parsedPrice,
      minStock: parsedMinStock,
    };
    existing ? updateItem(existing.id, data) : addItem(data);
    navigation.goBack();
  };

  const remove = () =>
    Alert.alert('Delete item', `Burahin ang "${existing.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: () => { deleteItem(existing.id); navigation.goBack(); },
      },
    ]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Field label="Item name" value={name} onChangeText={setName} placeholder="e.g. Bond Paper" />
      <Field label="Category" value={category} onChangeText={setCategory} placeholder="e.g. Office" />
      <Field label="Quantity" value={quantity} onChangeText={setQuantity} keyboardType="numeric" />
      <Field label="Price (₱)" value={price} onChangeText={setPrice} keyboardType="decimal-pad" />
      <Field label="Minimum stock level" value={minStock} onChangeText={setMinStock} keyboardType="numeric" />

      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveText}>{existing ? 'Save changes' : 'Add item'}</Text>
      </TouchableOpacity>

      {existing && (
        <TouchableOpacity style={styles.delBtn} onPress={remove}>
          <Text style={styles.delText}>Delete item</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  label: { fontWeight: '600', marginBottom: 6, color: '#334155' },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 12, fontSize: 16 },
  saveBtn: { backgroundColor: '#1d3fd8', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  delBtn: { padding: 16, alignItems: 'center', marginTop: 8 },
  delText: { color: '#dc2626', fontWeight: '700' },
});
