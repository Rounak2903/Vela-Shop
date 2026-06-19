"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { api } from "../lib/api";
import { useAuth } from "./AuthContext";

type Product = {
  id: number;
  name: string;
  price: number;
  image_url: string;
  sizes?: string;
};

type CartItem = {
  id: number;
  product: Product;
  size?: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  subtotal: number;
  itemCount: number;
  refreshing: boolean;
  addItem: (productId: number, size?: string, quantity?: number) => Promise<void>;
  updateItem: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    if (!token) {
      setItems([]);
      setSubtotal(0);
      return;
    }
    setRefreshing(true);
    try {
      const data = await api.getCart(token);
      setItems(data.items);
      setSubtotal(data.subtotal);
    } finally {
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function addItem(productId: number, size?: string, quantity = 1) {
    if (!token) throw new Error("AUTH_REQUIRED");
    const data = await api.addToCart(token, { product_id: productId, size, quantity });
    setItems(data.items);
    setSubtotal(data.subtotal);
  }

  async function updateItem(itemId: number, quantity: number) {
    if (!token) return;
    const data = await api.updateCartItem(token, itemId, quantity);
    setItems(data.items);
    setSubtotal(data.subtotal);
  }

  async function removeItem(itemId: number) {
    if (!token) return;
    const data = await api.removeCartItem(token, itemId);
    setItems(data.items);
    setSubtotal(data.subtotal);
  }

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, subtotal, itemCount, refreshing, addItem, updateItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
