import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ExploreScreen({ navigation }: any) {
  // Profile is a DRAWER-level screen, not a tab screen.
  // Explore lives inside the Bottom Tab navigator, so to reach a screen
  // OUTSIDE this tab navigator, we go through the parent (the Drawer).
  const handleGoToProfile = () => {
    navigation.getParent()?.navigate('Profile');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore</Text>
      <Button title="Go to Profile" onPress={handleGoToProfile} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});