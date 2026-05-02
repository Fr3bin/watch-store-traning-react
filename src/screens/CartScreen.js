import { useLayoutEffect } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import WatchImage from '../components/WatchImage';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { items, increment, decrement, removeLine, clearCart, totalPrice } =
    useCart();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight:
        items.length > 0
          ? () => (
              <Pressable
                onPress={() => {
                  Alert.alert(
                    'Clear cart?',
                    'Remove all items from your cart.',
                    [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Clear', style: 'destructive', onPress: clearCart },
                    ]
                  );
                }}
                style={({ pressed }) => [styles.clearHeader, pressed && { opacity: 0.7 }]}
              >
                <Text style={styles.clearHeaderText}>Clear</Text>
              </Pressable>
            )
          : undefined,
    });
  }, [navigation, items.length, clearCart]);

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptyHint}>
          Browse the catalog and tap “Add to cart” on a watch you like.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.shopButton, pressed && { opacity: 0.9 }]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.shopButtonText}>Browse watches</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={items}
        keyExtractor={(line) => line.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <WatchImage uri={item.imageUrl} style={styles.thumb} />
            <View style={styles.rowBody}>
              <Text style={styles.rowBrand}>{item.brand}</Text>
              <Text style={styles.rowName} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={styles.rowPrice}>
                ${item.price} each · ${item.price * item.quantity} subtotal
              </Text>
              <View style={styles.qtyRow}>
                <Pressable
                  style={styles.qtyBtn}
                  onPress={() => decrement(item.id)}
                  accessibilityLabel="Decrease quantity"
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </Pressable>
                <Text style={styles.qtyValue}>{item.quantity}</Text>
                <Pressable
                  style={styles.qtyBtn}
                  onPress={() => increment(item.id)}
                  accessibilityLabel="Increase quantity"
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </Pressable>
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => removeLine(item.id)}
                  accessibilityLabel="Remove item"
                >
                  <Text style={styles.removeBtnText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
        <Pressable
          style={({ pressed }) => [styles.checkout, pressed && { opacity: 0.9 }]}
          onPress={() =>
            Alert.alert(
              'Checkout',
              `Demo app — total $${totalPrice.toFixed(2)}. Clear cart to start over?`,
              [
                { text: 'Not now', style: 'cancel' },
                { text: 'Clear cart', onPress: clearCart },
              ]
            )
          }
        >
          <Text style={styles.checkoutText}>Checkout (demo)</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  list: {
    padding: 16,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  rowBody: {
    flex: 1,
    marginLeft: 12,
  },
  rowBrand: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  rowName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 2,
  },
  rowPrice: {
    fontSize: 13,
    color: '#475569',
    marginTop: 6,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: -2,
  },
  qtyValue: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 10,
    color: '#0f172a',
  },
  removeBtn: {
    marginLeft: 'auto',
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  removeBtnText: {
    color: '#dc2626',
    fontWeight: '600',
    fontSize: 14,
  },
  footer: {
    padding: 16,
    paddingBottom: 28,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  totalLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 4,
    marginBottom: 14,
  },
  checkout: {
    backgroundColor: '#0f172a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  shopButton: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  shopButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearHeader: {
    marginRight: 12,
    paddingVertical: 6,
  },
  clearHeaderText: {
    color: '#dc2626',
    fontSize: 16,
    fontWeight: '600',
  },
});
