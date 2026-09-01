import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f7f8fa" },
  filterRow: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: "#2962ff",
  },
  chipText: {
    color: "#333",
    fontWeight: "600",
  },
  chipTextActive: {
    color: "#fff",
  },
  row: {
    gap: 50,
  },
});
