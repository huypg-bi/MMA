import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Badge from "../../components/Badge";
import HeaderComponent from "../../components/HeaderComponent";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { detailsStyles as styles } from "../../styles/details";
import { getAge } from "../../utils/age";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";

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
      showRemoveFavoriteToast(item.playerName);
    } else {
      await addFavorite(item);
      setIsFavorite(true);
      showAddFavoriteToast(item.playerName);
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
          <Image source={{ uri: item.image }} style={styles.image} />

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
          <Text style={styles.name}>{item.playerName}</Text>
          <Text style={styles.metaText}>Passing Accuracy: {Math.round(item.PassingAccuracy * 100)}%</Text>
          <Text style={styles.metaText}>Age: {getAge(item.YoB)}</Text>
          <Text style={styles.metaText}>Position: {item.position}</Text>
          <Text style={styles.metaText}>Minutes Played: {item.MinutesPlayed}</Text>
          <Text style={styles.metaText}>Team: {item.team}</Text>
          <Badge isFeatured={item.isCaptain} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;
