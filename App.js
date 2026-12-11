import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import DrawerNavigator from './navigation/DrawerNavigator';
import { InventoryProvider } from './context/InventoryContext';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <InventoryProvider>
        <NavigationContainer>
          <DrawerNavigator />
        </NavigationContainer>
      </InventoryProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
