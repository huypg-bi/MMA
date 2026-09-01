import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderComponent from "../../components/HeaderComponent";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { detailsStyles as styles } from "../../styles/details";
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
    // sửa
    if (isFavorite) {
      await removeFavorite(item.id);
      setIsFavorite(false);
      showRemoveFavoriteToast(item.jeName);
    } else {
      await addFavorite(item);
      setIsFavorite(true);
      showAddFavoriteToast(item.jeName);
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
          <Text
            style={[
              styles.name,
              { color: (Array.isArray(item.color) ? item.color[0] : item.color)?.toLowerCase() },
            ]}
          >
            {item.jeName}
          </Text>
          <Text style={styles.metaText}>
            Ship: {item.shipped === 0 ? "Freeship" : `${(item.shipped * 25000).toLocaleString("en-US")} VND`}
          </Text>
          <Text style={styles.metaText}>Cost: {(item.cost * 25000).toLocaleString("en-US")} VND</Text>
          <Text style={styles.metaText}>Price: {((item.cost + item.shipped) * 25000).toLocaleString("en-US")} VND</Text>
          <Text style={styles.metaText}>Material: {item.material}</Text>
          <Text style={styles.metaText}>Brand: {item.brand}</Text>
          <Text style={styles.metaText}>Percent Off: {Math.round(item.percentOff * 100)}%</Text>
          {item.stoneStyle && <Ionicons name="star" size={18} color="#FFD700" />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;
