import { StyleSheet } from "react-native";

export const cardStyles = StyleSheet.create({
  card: {
    width: 150,
    marginBottom: 16,
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: 150,
    height: 190,
    resizeMode: "cover",
    borderRadius: 14,
    backgroundColor: "#eee",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  favoriteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 16,
    padding: 5,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  name: {
    fontWeight: "bold",
    marginTop: 6,
  },
  meta: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  actionRow: {
    flexDirection: "row",
    marginTop: 6,
    gap: 12,
  },
});
