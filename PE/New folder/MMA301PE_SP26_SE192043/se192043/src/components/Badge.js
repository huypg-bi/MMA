import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { badgeStyles as styles } from "../styles/badge";

// const Badge = ({ isFeatured }) => {
//   const color = isFeatured ? "#b8860b" : "#546e7a";

//   return (
//     <View style={[styles.badge, isFeatured ? styles.activeBadge : styles.defaultBadge]}>
//       <Ionicons name={isFeatured ? "checkmark-circle" : "close-circle"} size={14} color={color} />
//       <Text style={[styles.badgeText, { color }]}>
//         {isFeatured ? "heath-and-safety" : "unheath-and-unsafety"}
//       </Text>
//     </View>
//   );
// };

// export default Badge;

// dùng khi true thì hiển thị text và false thì ko hiển thị gì cả
const Badge = ({ isFeatured }) => {
  if (!isFeatured) return null;

  return (
    <View style={[styles.badge, styles.activeBadge]}>
      <Ionicons name="star" size={14} color="#b8860b" />
      <Text style={[styles.badgeText, { color: "#b8860b" }]}>heath-and-safety</Text>
    </View>
  );
};

export default Badge;