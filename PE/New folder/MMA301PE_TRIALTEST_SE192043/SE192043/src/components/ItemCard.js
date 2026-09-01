import { Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { cardStyles as styles } from "../styles/card";
import { getAge } from "../utils/age";
import Badge from "./Badge";

const ItemCard = ({ player, isFavorite, onPress, onToggleFavorite, onRemove }) => {

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <TouchableOpacity onPress={onPress}>
          <Image source={{ uri: player.image }} style={styles.image} />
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
        <Text style={styles.name}>{player.playerName}</Text>
      </TouchableOpacity>

      <Text style={styles.meta}>
        Position: {player.position}
      </Text>

      <Text style={styles.meta}>
        Age: {getAge(player.YoB)}
      </Text>

      <Badge isFeatured={player.isCaptain} />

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
