// src/screens/ProductDetailScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import RentDurationSelector from "../components/RentDurationSelector";
import { useCart } from "../context/CartContext";
import { formatTaka, getRentPrice } from "../utils/pricing";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const [mode, setMode] = useState("buy"); // 'buy' | 'rent'
  const [duration, setDuration] = useState("week");

  function handleAddToCart() {
    if (product.stock <= 0) {
      return Alert.alert("Out of stock", "This product is currently unavailable.");
    }
    addToCart({
      product,
      type: mode,
      duration: mode === "rent" ? duration : null,
      qty: 1,
    });
    Alert.alert("Added to cart ✅", product.name, [
      { text: "Keep browsing", style: "cancel" },
      {
        text: "Go to cart",
        onPress: () => navigation.navigate("MainTabs", { screen: "Cart" }),
      },
    ]);
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <Text
          style={[
            styles.stock,
            { color: product.stock > 0 ? "#16A34A" : "#DC2626" },
          ]}
        >
          {product.stock > 0 ? `${product.stock} units in stock` : "Out of stock"}
        </Text>

        {/* Buy / Rent toggle */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === "buy" && styles.toggleBtnActive]}
            onPress={() => setMode("buy")}
          >
            <Text style={[styles.toggleText, mode === "buy" && styles.toggleTextActive]}>
              Buy - {formatTaka(product.buyPrice)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === "rent" && styles.toggleBtnActive]}
            onPress={() => setMode("rent")}
          >
            <Text style={[styles.toggleText, mode === "rent" && styles.toggleTextActive]}>
              Rent
            </Text>
          </TouchableOpacity>
        </View>

        {mode === "rent" && (
          <>
            <Text style={styles.sectionLabel}>Choose rent duration</Text>
            <RentDurationSelector
              product={product}
              selected={duration}
              onSelect={setDuration}
            />
            <Text style={styles.totalPreview}>
              Total: {formatTaka(getRentPrice(product, duration))} /{" "}
              {duration === "week" ? "week" : duration === "month" ? "month" : "year"}
            </Text>
          </>
        )}
      </View>

      <View style={{ height: 100 }} />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
          <Ionicons name="cart" size={18} color="#fff" />
          <Text style={styles.cartButtonText}>
            {mode === "buy" ? "Buy - Add to cart" : "Rent - Add to cart"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width: "100%", height: 260, backgroundColor: "#F1F5F9" },
  content: { padding: 20 },
  category: {
    fontSize: 12,
    color: "#6366F1",
    fontWeight: "700",
    textTransform: "uppercase",
  },
  name: { fontSize: 22, fontWeight: "800", color: "#0F172A", marginTop: 6 },
  description: { fontSize: 14, color: "#64748B", marginTop: 10, lineHeight: 20 },
  stock: { fontSize: 13, fontWeight: "700", marginTop: 12 },
  toggleRow: { flexDirection: "row", marginTop: 20 },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginRight: 8,
  },
  toggleBtnActive: { backgroundColor: "#0F172A", borderColor: "#0F172A" },
  toggleText: { fontWeight: "700", color: "#334155", fontSize: 13 },
  toggleTextActive: { color: "#fff" },
  sectionLabel: { marginTop: 22, fontWeight: "700", color: "#0F172A", fontSize: 14 },
  totalPreview: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  cartButton: {
    flexDirection: "row",
    backgroundColor: "#0F172A",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  cartButtonText: { color: "#fff", fontWeight: "700", fontSize: 15, marginLeft: 8 },
});
