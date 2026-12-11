import { Alert, Platform } from 'react-native';
import { Share } from 'react-native';

export function confirm(title, message, onOk, okText = 'Delete') {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n${message}`)) onOk();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: okText, style: 'destructive', onPress: onOk },
  ]);
}

export function notify(title, message) {
  if (Platform.OS === 'web') window.alert(`${title}\n${message}`);
  else Alert.alert(title, message);
}

export async function exportItemsCsv(items) {
  const escapeCsv = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const rows = items.map((item) =>
    [escapeCsv(item.name), escapeCsv(item.category), item.quantity, item.price, item.minStock].join(',')
  );
  const csv = ['Name,Category,Quantity,Price,Min Stock', ...rows].join('\n');

  if (Platform.OS === 'web') {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'inventory.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  } else {
    await Share.share({ message: csv, title: 'Inventory CSV' });
  }
}

export const fmtDate = (iso) => {
  const date = new Date(iso);
  return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
};
