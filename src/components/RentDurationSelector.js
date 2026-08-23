// src/components/RentDurationSelector.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { DURATION_LABELS, getRentPrice, formatTaka } from "../utils/pricing";

export default function RentDurationSelector({ product, selected, onSelect }) {
  const durations = ["week", "month", "year"];
  return (
    <View style={styles.row}>
      {durations.map((d) => {
        const active = selected === d;
        return (
          <TouchableOpacity
            key={d}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(d)}
          >
            <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
              {DURATION_LABELS[d]}
            </Text>
            <Text style={[styles.chipPrice, active && styles.chipLabelActive]}>
              {formatTaka(getRentPrice(product, d))}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  chip: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  chipActive: { backgroundColor: "#0F172A", borderColor: "#0F172A" },
  chipLabel: { fontSize: 12, fontWeight: "600", color: "#334155" },
  chipPrice: { fontSize: 13, fontWeight: "700", color: "#0F172A", marginTop: 2 },
  chipLabelActive: { color: "#fff" },
});
