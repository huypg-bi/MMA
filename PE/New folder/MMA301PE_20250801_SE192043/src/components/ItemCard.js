import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { cardStyles as styles } from "../styles/card";

const ItemCard = ({ handbag, isFavorite, onPress, onToggleFavorite, onRemove }) => {

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <TouchableOpacity onPress={onPress}>
          <Image source={{ uri: handbag.uri }} style={styles.image} />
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
        <Text style={styles.name}>{handbag.handbagName}</Text>
      </TouchableOpacity>

      <Text style={styles.meta}>
        Percent Off: {Math.round(handbag.percentOff * 100)}%
      </Text>

      <FontAwesome
        name={!handbag.gender ? "female" : "male"}
        size={24}
        color="black"
      />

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
