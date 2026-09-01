import { StyleSheet } from "react-native";

export const badgeStyles = StyleSheet.create({
  badge: {
    marginTop: 6,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  activeBadge: {
    backgroundColor: "#fff8e1",
  },
  defaultBadge: {
    backgroundColor: "#eceff1",
  },
  badgeText: {
    marginLeft: 4,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
  },
});
