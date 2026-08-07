import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { DrawerActions } from '@react-navigation/native';

export default function FeedScreen({ navigation }: any) {
  // Feed is nested inside BottomTabNavigator, which is nested inside
  // DrawerNavigator. Dispatching DrawerActions.openDrawer() automatically
  // bubbles UP through the navigator tree until it finds the nearest
  // Drawer navigator — we don't need to manually chain .getParent() calls.
  const handleOpenDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feed</Text>
      <Button title="Open Drawer" onPress={handleOpenDrawer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});