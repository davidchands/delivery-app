'use client';

import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

function matchCartItem(cartItem, vendorId, itemId) {
  return cartItem.vendorId === vendorId && cartItem.id === itemId;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (item, vendor) => {
    setCart((prev) => {
      const existingItem = prev.find((cartItem) =>
        matchCartItem(cartItem, vendor.id, item.id)
      );

      if (existingItem) {
        return prev.map((cartItem) =>
          matchCartItem(cartItem, vendor.id, item.id)
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [
        ...prev,
        {
          ...item,
          vendorId: vendor.id,
          vendorName: vendor.name,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (vendorId, itemId) => {
    setCart((prev) =>
      prev
        .map((cartItem) =>
          matchCartItem(cartItem, vendorId, itemId)
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const getQuantity = (vendorId, itemId) => {
    return (
      cart.find((cartItem) => matchCartItem(cartItem, vendorId, itemId))
        ?.quantity ?? 0
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        getQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
