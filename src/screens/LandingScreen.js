import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function LandingScreen({ navigation }) {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <Text style={styles.kicker}>Welcome</Text>
        <Text style={styles.title}>Watch Store</Text>
        <Text style={styles.tagline}>
          Discover curated timepieces—from everyday automatics to field watches and
          trainers’ GPS companions.
        </Text>
        <View style={styles.divider} />
        <Pressable
          style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
          onPress={() => navigation.replace('Home')}
          accessibilityRole="button"
          accessibilityLabel="Browse the watch catalog"
        >
          <Text style={styles.primaryText}>Browse collection</Text>
        </Pressable>
        <Text style={styles.hint}>Tap to explore the catalog and your cart.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  content: {
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  kicker: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#f8fafc',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 16,
  },
  tagline: {
    color: '#cbd5e1',
    fontSize: 17,
    lineHeight: 26,
  },
  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 32,
    opacity: 0.9,
  },
  primary: {
    backgroundColor: '#38bdf8',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  pressed: {
    opacity: 0.9,
  },
  primaryText: {
    color: '#0f172a',
    fontSize: 17,
    fontWeight: '700',
  },
  hint: {
    color: '#64748b',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
