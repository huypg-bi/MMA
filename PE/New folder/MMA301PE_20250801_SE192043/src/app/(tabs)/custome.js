import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HandbagAPI } from "../../api/HandbagAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { customeStyles as styles } from "../../styles/custome";
import { addFavorite, clearFavorites, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { confirmAction } from "../../utils/confirm";

const CustomesScreen = () => {
  const router = useRouter();
  const [customes, setCustomes] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const fetchCustomes = async () => {
    try {
      const data = await HandbagAPI.getAllHandbags();

      // sửa: điều kiện lọc 
      const filtered = data.filter(
        (item) => item.gender === true && item.category === "Shoulder Bag" && !item.color.includes("Gray")
      );

      // sửa: sort giảm dần 
      const sorted = [...filtered].sort((a, b) => a.brand.localeCompare(b.brand));

      setCustomes(sorted);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  const isFavorite = (handbag) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === handbag.id);
  };

  const handleToggleFavorite = (handbag) => {
    const favorite = isFavorite(handbag);
    confirmAction(
      favorite ? "Remove Favorite" : "Add to Favorite",
      `Are you sure you want to ${favorite ? "remove" : "add"} ${handbag.handbagName} ${favorite ? "from" : "to"} favorites?`,
      "Confirm",
      async () => {
        const updated = favorite ? await removeFavorite(handbag.id) : await addFavorite(handbag);
        setFavorites(updated);
        favorite ? showRemoveFavoriteToast(handbag.handbagName) : showAddFavoriteToast(handbag.handbagName);
      }
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite handbags?",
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
      fetchCustomes();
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
        data={customes}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ItemCard
            // sửa 
            handbag={item}
            isFavorite={isFavorite(item)}
            onPress={() => goToDetails(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default CustomesScreen;
