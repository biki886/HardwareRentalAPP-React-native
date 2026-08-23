// src/screens/CartScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { lineTotal, cartTotal, formatTaka, DURATION_LABELS } from "../utils/pricing";
import { createOrder } from "../services/firebaseService";

export default function CartScreen({ navigation }) {
  const { items, removeFromCart, updateQty, clearCart } = useCart();
  const { user } = useAuth();
  const [placing, setPlacing] = useState(false);

  async function handleCheckout() {
    if (items.length === 0) return;
    if (!user) {
      return Alert.alert("Login required", "Please login before placing an order.");
    }
    setPlacing(true);
    try {
      await createOrder({
        userId: user.uid,
        userEmail: user.email,
        items: items.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          type: i.type,
          duration: i.duration,
          qty: i.qty,
          price: lineTotal(i),
        })),
        total: cartTotal(items),
      });
      clearCart();
      Alert.alert("Order confirmed ✅", "Your order has been placed successfully.", [
        { text: "OK", onPress: () => navigation.navigate("Orders") },
      ]);
    } catch (err) {
      Alert.alert("Order failed", err.message);
    } finally {
      setPlacing(false);
    }
  }

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={54} color="#CBD5E1" />
        <Text style={styles.emptyText}>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.product.image }} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.name} numberOfLines={2}>
                {item.product.name}
              </Text>
              <Text style={styles.meta}>
                {item.type === "rent"
                  ? `Rent - ${DURATION_LABELS[item.duration]}`
                  : "Buy"}
              </Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQty(item.key, item.qty - 1)}
                >
                  <Text style={styles.qtyBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.qty}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQty(item.key, item.qty + 1)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.price}>{formatTaka(lineTotal(item))}</Text>
              <TouchableOpacity onPress={() => removeFromCart(item.key)}>
                <Ionicons name="trash-outline" size={18} color="#DC2626" style={{ marginTop: 10 }} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatTaka(cartTotal(items))}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout} disabled={placing}>
          {placing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.checkoutText}>Checkout</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyText: { marginTop: 10, color: "#94A3B8", fontSize: 15 },
  cartItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
  },
  image: { width: 64, height: 64, borderRadius: 10, backgroundColor: "#F1F5F9" },
  name: { fontWeight: "700", fontSize: 14, color: "#0F172A" },
  meta: { fontSize: 12, color: "#64748B", marginTop: 2 },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyBtnText: { fontWeight: "700", fontSize: 15, color: "#0F172A" },
  qtyText: { marginHorizontal: 12, fontWeight: "700" },
  price: { fontWeight: "800", color: "#0F172A", fontSize: 14 },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    backgroundColor: "#fff",
  },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  totalLabel: { fontSize: 15, color: "#64748B", fontWeight: "600" },
  totalValue: { fontSize: 20, fontWeight: "800", color: "#0F172A" },
  checkoutBtn: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
