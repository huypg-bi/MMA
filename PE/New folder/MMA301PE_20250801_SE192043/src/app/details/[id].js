import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderComponent from "../../components/HeaderComponent";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { detailsStyles as styles } from "../../styles/details";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import ColorTags from "../../utils/ColorTags";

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
      showRemoveFavoriteToast(item.handbagName);
    } else {
      await addFavorite(item);
      setIsFavorite(true);
      showAddFavoriteToast(item.handbagName);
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
          <Image source={{ uri: item.uri }} style={styles.image} />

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
          <Text style={styles.name}>{item.handbagName}</Text>
          <Text style={styles.metaText}>Percent Off: {Math.round(item.percentOff * 100)}%</Text>
          <Text style={styles.metaText}>Category: {item.category}</Text>
          <Text style={styles.metaText}>Cost: {(item.cost * 26000).toLocaleString("en-US")} VND</Text>
          <Text style={styles.metaText}>Color:</Text>
          <ColorTags colors={item.color} />
          <Text style={styles.metaText}>Brand: {item.brand}</Text>
          <FontAwesome
            name={!item.gender ? "female" : "male"}
            size={24}
            color="black"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;
