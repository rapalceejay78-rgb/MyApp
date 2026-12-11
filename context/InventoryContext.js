import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'inventory_items_v1';
const InventoryContext = createContext(null);

const SAMPLE = [
  { id: '1', name: 'Bond Paper A4', category: 'Office', quantity: 40, minStock: 10, price: 250 },
  { id: '2', name: 'Ballpen (Blue)', category: 'Office', quantity: 5, minStock: 20, price: 8 },
  { id: '3', name: 'Mineral Water 500ml', category: 'Drinks', quantity: 0, minStock: 12, price: 20 },
];

export const getStatus = (item) => {
  const quantity = Number(item.quantity) || 0;
  const minStock = Number(item.minStock) || 0;
  if (quantity <= 0) return 'out';
  if (quantity <= minStock) return 'low';
  return 'ok';
};

export function InventoryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load saved data
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          setItems(SAMPLE);
          return;
        }
        const parsed = JSON.parse(raw);
        setItems(Array.isArray(parsed) ? parsed : SAMPLE);
      } catch (e) {
        setItems(SAMPLE);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Save on every change
  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch((error) => {
        console.error('Unable to save inventory:', error);
      });
    }
  }, [items, loading]);

  const addItem = (data) =>
    setItems((prev) => [{ ...data, id: Date.now().toString() }, ...prev]);

  const updateItem = (id, data) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));

  const deleteItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <InventoryContext.Provider value={{ items, loading, addItem, updateItem, deleteItem }}>
      {children}
    </InventoryContext.Provider>
  );
}

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
};
