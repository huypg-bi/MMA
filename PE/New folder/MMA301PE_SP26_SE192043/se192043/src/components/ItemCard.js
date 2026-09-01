import { Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { cardStyles as styles } from "../styles/card";
import { getCaloriesColor } from "../utils/calories";
import { RatingStars } from "../utils/rating";
import Badge from "./Badge";

const ItemCard = ({ food, isFavorite, onPress, onToggleFavorite, onRemove }) => {

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <TouchableOpacity onPress={onPress}>
          <Image source={{ uri: food.imageUrl }} style={styles.image} />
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
        <Text style={styles.name}>{food.foodName}</Text>
      </TouchableOpacity>

      <Text style={styles.meta}>
        <RatingStars rating={food.rating} />
      </Text>

      <Text style={[styles.meta, { color: getCaloriesColor(food.calories) }]}>
        Calories: {food.calories}
      </Text>

      <Badge isFeatured={food.isVegetarian} />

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
