import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FoodAPI } from "../../api/FoodAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { gourmetStyles as styles } from "../../styles/gourmet";
import { addFavorite, clearFavorites, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { confirmAction } from "../../utils/confirm";

const GourmetsScreen = () => {
  const router = useRouter();
  const [gourmets, setGourmets] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const fetchGourmets = async () => {
    try {
      const data = await FoodAPI.getAllFoods();

      // sửa: điều kiện lọc 
      const filtered = data.filter(
        (item) => item.rating >= 4 && item.calories > 800
      );

      // sửa: sort giảm dần 
      const sorted = [...filtered].sort((a, b) => a.nation.localeCompare(b.nation));

      setGourmets(sorted);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  const isFavorite = (food) => {
    return Array.isArray(favorites) && favorites.some((item) => item._id === food._id);
  };

  const handleToggleFavorite = (food) => {
    const favorite = isFavorite(food);
    confirmAction(
      favorite ? "Remove Favorite" : "Add to Favorite",
      `Are you sure you want to ${favorite ? "remove" : "add"} ${food.foodName} ${favorite ? "from" : "to"} favorites?`,
      "Confirm",
      async () => {
        const updated = favorite ? await removeFavorite(food._id) : await addFavorite(food);
        setFavorites(updated);
        favorite ? showRemoveFavoriteToast(food.foodName) : showAddFavoriteToast(food.foodName);
      }
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite foods?",
      "Clear",
      async () => {
        const updated = await clearFavorites();
        setFavorites(updated);
      }
    );
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[_id]", params: { _id: String(item._id), item: JSON.stringify(item) } });
  };

  useFocusEffect(
    useCallback(() => {
      fetchGourmets();
      loadFavorites();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      {favorites.length > 0 && (
        <TouchableOpacity onPress={handleClearAll} style={styles.clearAllButton}>
          <Text style={styles.clearAllText}>Clear All Favorites</Text>
        </TouchableOpacity>
      )}
      <FlatList
        // sửa data
        data={gourmets}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item._id.toString()}
        renderItem={({ item }) => (
          <ItemCard
            // sửa 
            food={item}
            isFavorite={isFavorite(item)}
            onPress={() => goToDetails(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default GourmetsScreen;
