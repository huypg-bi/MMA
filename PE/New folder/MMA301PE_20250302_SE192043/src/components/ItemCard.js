import { Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { cardStyles as styles } from "../styles/card";

const ItemCard = ({ je, isFavorite, onPress, onToggleFavorite, onRemove }) => {

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <TouchableOpacity onPress={onPress}>
          <Image source={{ uri: je.image }} style={styles.image} />
        </TouchableOpacity>

        {onToggleFavorite && (
          <TouchableOpacity style={styles.favoriteButton} onPress={onToggleFavorite}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={isFavorite ? "red" : "gray"}
            />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity onPress={onPress}>
        <Text style={styles.name}>{je.jeName}</Text>
      </TouchableOpacity>

      <Text style={[styles.meta, { fontSize: 16, fontWeight: "800", color: "#e53935" }]}>
        {Math.round(je.percentOff * 100)}% OFF
      </Text>

      {onRemove && (
        <View style={styles.actionRow}>
          <TouchableOpacity onPress={onRemove}>
            <Ionicons name="trash" size={22} color="red" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default ItemCard;
