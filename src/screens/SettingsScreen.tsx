import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function SettingsScreen({ navigation }: any) {
  // Settings is a DRAWER-level screen. Feed is a TAB screen, nested
  // INSIDE the "Home" drawer entry. To navigate into a specific tab
  // from outside the tab navigator, we pass a nested params object:
  // navigate('Home', { screen: 'Feed' }) tells the Drawer to go to
  // the "Home" entry, and then tells the Tab navigator inside it
  // to specifically open the "Feed" tab.
  const handleGoToFeed = () => {
    navigation.navigate('Home', { screen: 'Feed' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Button title="Go to Feed" onPress={handleGoToFeed} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});