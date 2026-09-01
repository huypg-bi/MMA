import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Badge from "../../components/Badge";
import HeaderComponent from "../../components/HeaderComponent";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { detailsStyles as styles } from "../../styles/details";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { getCaloriesColor } from "../../utils/calories";
import { RatingStars } from "../../utils/rating";

const DetailsScreen = () => {
  const { item: itemParam } = useLocalSearchParams();
  const item = JSON.parse(itemParam);
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);

  const checkFavoriteStatus = async () => {
    const favorites = await getFavorites();
    const exists = favorites.some((fav) => fav._id === item._id);
    setIsFavorite(exists);
  };

  const toggleFavorite = async () => {
    if (isFavorite) {
      await removeFavorite(item._id);
      setIsFavorite(false);
      showRemoveFavoriteToast(item.foodName);
    } else {
      await addFavorite(item);
      setIsFavorite(true);
      showAddFavoriteToast(item.foodName);
    }
  };

  useEffect(() => {
    checkFavoriteStatus();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      <HeaderComponent handleGoBack={() => router.back()} />

      <ScrollView>
        <View>
          <Image source={{ uri: item.imageUrl }} style={styles.image} />

          <TouchableOpacity style={styles.heart} onPress={toggleFavorite}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={28}
              color={isFavorite ? "#e53935" : "#333"}
            />
          </TouchableOpacity>
        </View>

        {/* sửa: toàn bộ field bên dưới */}
        <View style={styles.infoBox}>
          <Text style={styles.name}>{item.foodName}</Text>
          <Text style={styles.metaText}>Food Description: {item.foodDescription}</Text>
          <Text style={styles.metaText}>Nation: {item.nation}</Text>
          <Badge isFeatured={item.isVegetarian} />
          <Text style={styles.metaText}><RatingStars rating={item.rating} /></Text>
          <Text style={[styles.metaText, { color: getCaloriesColor(item.calories) }]}>
            Calories: {item.calories}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;
