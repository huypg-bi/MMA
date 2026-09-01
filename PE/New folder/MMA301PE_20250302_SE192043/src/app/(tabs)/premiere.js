import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { JeAPI } from "../../api/JeAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { premiereStyles as styles } from "../../styles/premiere";
import { addFavorite, clearFavorites, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { confirmAction } from "../../utils/confirm";

const PremieresScreen = () => {
  const router = useRouter();
  const [premieres, setPremieres] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const fetchPremieres = async () => {
    try {
      const data = await JeAPI.getAllJes();

      // sửa: điều kiện lọc 
      const filtered = data.filter(
        (item) => Array.isArray(item.color) && item.color.length > 1 && item.stoneStyle && item.shipped > item.cost * 0.1
      );

      // sửa: sort giảm dần 
      const sorted = [...filtered].sort((a, b) => (b.cost + b.shipped) - (a.cost + a.shipped));

      setPremieres(sorted);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  const isFavorite = (je) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === je.id);
  };

  const handleToggleFavorite = (je) => {
    const favorite = isFavorite(je);
    // sửa
    confirmAction(
      favorite ? "Remove Favorite" : "Add to Favorite",
      `Are you sure you want to ${favorite ? "remove" : "add"} ${je.jeName} ${favorite ? "from" : "to"} favorites?`,
      "Confirm",
      async () => {
        const updated = favorite ? await removeFavorite(je.id) : await addFavorite(je);
        setFavorites(updated);
        favorite ? showRemoveFavoriteToast(je.jeName) : showAddFavoriteToast(je.jeName);
      }
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite jes?",
      "Clear",
      async () => {
        const updated = await clearFavorites();
        setFavorites(updated);
      }
    );
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[id]", params: { id: String(item.id), item: JSON.stringify(item) } });
  };

  useFocusEffect(
    useCallback(() => {
      // sửa: field 
      fetchPremieres();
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
        data={premieres}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ItemCard
            // sửa 
            je={item}
            isFavorite={isFavorite(item)}
            onPress={() => goToDetails(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default PremieresScreen;
