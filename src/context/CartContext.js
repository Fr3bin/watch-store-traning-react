import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(undefined);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = useCallback((watch) => {
    setItems((prev) => {
      const found = prev.find((line) => line.id === watch.id);
      if (found) {
        return prev.map((line) =>
          line.id === watch.id ? { ...line, quantity: line.quantity + 1 } : line
        );
      }
      return [
        ...prev,
        {
          id: watch.id,
          brand: watch.brand,
          name: watch.name,
          price: watch.price,
          imageUrl: watch.imageUrl,
          quantity: 1,
        },
      ];
    });
  }, []);

  const increment = useCallback((watchId) => {
    setItems((prev) =>
      prev.map((line) =>
        line.id === watchId ? { ...line, quantity: line.quantity + 1 } : line
      )
    );
  }, []);

  const decrement = useCallback((watchId) => {
    setItems((prev) =>
      prev
        .map((line) =>
          line.id === watchId ? { ...line, quantity: line.quantity - 1 } : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeLine = useCallback((watchId) => {
    setItems((prev) => prev.filter((line) => line.id !== watchId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalQuantity = items.reduce((sum, line) => sum + line.quantity, 0);
  const totalPrice = items.reduce((sum, line) => sum + line.price * line.quantity, 0);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      increment,
      decrement,
      removeLine,
      clearCart,
      totalQuantity,
      totalPrice,
    }),
    [items, addToCart, increment, decrement, removeLine, clearCart, totalQuantity, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
