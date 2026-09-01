import { StyleSheet } from "react-native";

export const favoriteStyles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  clearAllButton: { marginBottom: 10, alignSelf: "flex-end" },
  clearAllText: { color: "red", fontWeight: "bold" },
  emptyBox: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 18, color: "#777" },
  row: { gap: 50 },
});
