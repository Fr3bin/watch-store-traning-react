import { useCallback } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import WatchImage from '../components/WatchImage';
import { WATCHES } from '../data/watches';

export default function HomeScreen({ navigation }) {
  const renderItem = useCallback(
    ({ item }) => (
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={() => navigation.navigate('Details', { watchId: item.id })}
        accessibilityRole="button"
        accessibilityLabel={`${item.brand} ${item.name}, ${item.price} dollars`}
      >
        <WatchImage uri={item.imageUrl} style={styles.thumb} />
        <View style={styles.cardBody}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    ),
    [navigation]
  );

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <View style={styles.screen}>
      <Text style={styles.intro}>
        {WATCHES.length} watches · tap a row for details and add to cart
      </Text>
      <FlatList
        data={WATCHES}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  intro: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    fontSize: 14,
    color: '#64748b',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.92,
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  cardBody: {
    flex: 1,
    marginLeft: 12,
  },
  brand: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 2,
  },
  price: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1d4ed8',
    marginTop: 6,
  },
  chevron: {
    fontSize: 28,
    color: '#94a3b8',
    marginLeft: 4,
  },
});
