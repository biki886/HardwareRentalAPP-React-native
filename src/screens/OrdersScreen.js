// src/screens/OrdersScreen.js
import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { fetchOrdersForUser } from "../services/firebaseService";
import { formatTaka, DURATION_LABELS } from "../utils/pricing";

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      return;
    }
    const data = await fetchOrdersForUser(user.uid);
    setOrders(data);
    setLoading(false);
    setRefreshing(false);
  }, [user]);

  // Refetch every time this tab comes into focus (e.g. right after checkout)
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      load();
    }, [load])
  );

  if (!user) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="receipt-outline" size={54} color="#CBD5E1" />
        <Text style={styles.emptyText}>Login to view your orders</Text>
      </View>
    );
  }

  if (loading) {
    return <ActivityIndicator size="large" color="#0F172A" style={{ marginTop: 60 }} />;
  }

  if (orders.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="receipt-outline" size={54} color="#CBD5E1" />
        <Text style={styles.emptyText}>No orders yet</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            load();
          }}
        />
      }
      renderItem={({ item }) => (
        <View style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <Text style={styles.orderId}>Order #{item.id.slice(0, 6).toUpperCase()}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{item.status || "pending"}</Text>
            </View>
          </View>
          {item.items?.map((line, idx) => (
            <Text key={idx} style={styles.lineText}>
              • {line.name} ({line.type === "rent" ? DURATION_LABELS[line.duration] : "Buy"}) x{line.qty}
            </Text>
          ))}
          <Text style={styles.total}>Total: {formatTaka(item.total)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyText: { marginTop: 10, color: "#94A3B8", fontSize: 15 },
  orderCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  orderId: { fontWeight: "700", color: "#0F172A" },
  statusBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: { fontSize: 11, color: "#4F46E5", fontWeight: "700", textTransform: "capitalize" },
  lineText: { fontSize: 13, color: "#475569", marginTop: 2 },
  total: { marginTop: 10, fontWeight: "800", color: "#0F172A" },
});