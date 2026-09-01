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
import ColorTags from "../../utils/ColorTags";
import { formatTime } from "../../utils/formatTime";

const DetailsScreen = () => {
  const { item: itemParam } = useLocalSearchParams();
  const item = JSON.parse(itemParam);
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);

  const checkFavoriteStatus = async () => {
    const favorites = await getFavorites();
    const exists = favorites.some((fav) => fav.id === item.id);
    setIsFavorite(exists);
  };

  const toggleFavorite = async () => {
    if (isFavorite) {
      await removeFavorite(item.id);
      setIsFavorite(false);
      showRemoveFavoriteToast(item.modelName);
    } else {
      await addFavorite(item);
      setIsFavorite(true);
      showAddFavoriteToast(item.modelName);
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
          <Image source={{ uri: item.imageUri }} style={styles.image} />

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
          <Text style={styles.name}>{item.modelName}</Text>
          <Text style={styles.metaText}>Progress: {Math.round(item.progress * 100)}%</Text>
          <Text style={styles.metaText}>Difficulty: {item.difficulty}</Text>
          <Text style={styles.metaText}>Folding Time: {formatTime(item.foldingTime)}</Text>
          <Text style={styles.metaText}>Colors: </Text>
          <ColorTags colors={item.colors} />
          <Text style={styles.metaText}>Designer: {item.designer}</Text>
          <Badge isFeatured={item.isSingleSheet} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;
