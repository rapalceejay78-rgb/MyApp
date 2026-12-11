import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'inventory_items_v1';
const HISTORY_KEY = 'inventory_history_v1';
const SETTINGS_KEY = 'inventory_settings_v1';
const InventoryContext = createContext(null);

const SAMPLE = [
  { id: '1', name: 'Bond Paper A4', category: 'Office', quantity: 40, minStock: 10, price: 250 },
  { id: '2', name: 'Ballpen (Blue)', category: 'Office', quantity: 5, minStock: 20, price: 8 },
  { id: '3', name: 'Mineral Water 500ml', category: 'Drinks', quantity: 0, minStock: 12, price: 20 },
];
const DEFAULT_SETTINGS = { currency: '₱', defaultMin: 5 };

export const getStatus = (item) => {
  const quantity = Number(item.quantity) || 0;
  const minStock = Number(item.minStock) || 0;
  if (quantity <= 0) return 'out';
  if (quantity <= minStock) return 'low';
  return 'ok';
};

export function InventoryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [history, setHistory] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  // Load saved data
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.multiGet([STORAGE_KEY, HISTORY_KEY, SETTINGS_KEY]);
        const [itemData, historyData, settingsData] = stored;
        const parsedItems = itemData?.[1] ? JSON.parse(itemData[1]) : SAMPLE;
        const parsedHistory = historyData?.[1] ? JSON.parse(historyData[1]) : [];
        const parsedSettings = settingsData?.[1] ? JSON.parse(settingsData[1]) : DEFAULT_SETTINGS;
        setItems(Array.isArray(parsedItems) ? parsedItems : SAMPLE);
        setHistory(Array.isArray(parsedHistory) ? parsedHistory : []);
        setSettings({ ...DEFAULT_SETTINGS, ...parsedSettings });
      } catch (e) {
        setItems(SAMPLE);
        setHistory([]);
        setSettings(DEFAULT_SETTINGS);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Save on every change
  useEffect(() => {
    if (!loading) {
      AsyncStorage.multiSet([
        [STORAGE_KEY, JSON.stringify(items)],
        [HISTORY_KEY, JSON.stringify(history)],
        [SETTINGS_KEY, JSON.stringify(settings)],
      ]).catch((error) => console.error('Unable to save inventory:', error));
    }
  }, [items, history, settings, loading]);

  const log = (entry) =>
    setHistory((previous) =>
      [{
        id: `${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
        date: new Date().toISOString(),
        ...entry,
      }, ...previous].slice(0, 500)
    );

  const addItem = (data) => {
    setItems((prev) => [{ ...data, id: Date.now().toString() }, ...prev]);
    log({ type: 'add', itemName: data.name, qty: data.quantity });
  };

  const updateItem = (id, data) => {
    const old = items.find((item) => item.id === id);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));
    if (!old) return;
    const difference = data.quantity !== undefined ? Number(data.quantity) - Number(old.quantity) : 0;
    if (difference !== 0) {
      log({ type: difference > 0 ? 'in' : 'out', itemName: old.name, qty: Math.abs(difference), after: data.quantity });
    } else if (['name', 'category', 'price', 'minStock'].some((key) => data[key] !== undefined && data[key] !== old[key])) {
      log({ type: 'edit', itemName: data.name ?? old.name });
    }
  };

  const deleteItem = (id) => {
    const old = items.find((item) => item.id === id);
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (old) log({ type: 'delete', itemName: old.name });
  };

  const updateSettings = (patch) => setSettings((previous) => ({ ...previous, ...patch }));
  const clearHistory = () => setHistory([]);
  const clearAll = () => {
    setItems([]);
    setHistory([]);
  };
  const money = (value) => `${settings.currency}${Number(value || 0).toLocaleString()}`;

  return (
    <InventoryContext.Provider
      value={{
        items, history, settings, loading, money,
        addItem, updateItem, deleteItem,
        updateSettings, clearHistory, clearAll,
      }}
    >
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
