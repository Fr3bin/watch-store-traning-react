import { useLayoutEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import WatchImage from '../components/WatchImage';
import { useCart } from '../context/CartContext';
import { getWatchById } from '../data/watches';

export default function DetailsScreen({ route, navigation }) {
  const watchId = route.params?.watchId;
  const watch = watchId ? getWatchById(watchId) : null;
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  useLayoutEffect(() => {
    if (watch) {
      navigation.setOptions({ title: `${watch.brand} ${watch.name}` });
    }
  }, [navigation, watch]);

  if (!watchId || !watch) {
    return (
      <View style={styles.centered}>
        <Text style={styles.missingTitle}>Watch not found</Text>
        <Text style={styles.missingText}>Go back and pick one from the list.</Text>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Back to catalog</Text>
        </Pressable>
      </View>
    );
  }

  const handleAdd = () => {
    addToCart(watch);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <WatchImage uri={watch.imageUrl} style={styles.hero} />
      <View style={styles.card}>
        <Text style={styles.brand}>{watch.brand}</Text>
        <Text style={styles.name}>{watch.name}</Text>
        <Text style={styles.price}>${watch.price}</Text>
        <Text style={styles.description}>{watch.description}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleAdd}
      >
        <Text style={styles.buttonText}>
          {justAdded ? 'Added to cart ✓' : 'Add to cart'}
        </Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.buttonSecondary,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => navigation.navigate('Cart')}
      >
        <Text style={styles.buttonSecondaryText}>View cart</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  hero: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  brand: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1d4ed8',
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
    marginTop: 14,
  },
  button: {
    backgroundColor: '#0f172a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonSecondary: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondaryText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  missingTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  missingText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 20,
  },
});
