// src/components/ProductCard.js
import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { formatTaka } from "../utils/pricing";

export default function ProductCard({ product, onPress }) {
  const lowestRent = Math.min(
    product.rent?.week ?? Infinity,
    product.rent?.month ?? Infinity,
    product.rent?.year ?? Infinity
  );

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.buyPrice}>{formatTaka(product.buyPrice)}</Text>
          <Text style={styles.rentPrice}>
            or rent from {formatTaka(lowestRent)}/wk
          </Text>
        </View>
        <Text
          style={[
            styles.stock,
            { color: product.stock > 0 ? "#16A34A" : "#DC2626" },
          ]}
        >
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: {
    width: 84,
    height: 84,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
  },
  info: { flex: 1, marginLeft: 12, justifyContent: "center" },
  category: {
    fontSize: 11,
    color: "#6366F1",
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 2,
  },
  name: { fontSize: 15, fontWeight: "700", color: "#0F172A" },
  priceRow: { flexDirection: "row", alignItems: "center", marginTop: 6, flexWrap: "wrap" },
  buyPrice: { fontSize: 15, fontWeight: "700", color: "#0F172A", marginRight: 8 },
  rentPrice: { fontSize: 12, color: "#64748B" },
  stock: { fontSize: 11, marginTop: 4, fontWeight: "600" },
});
