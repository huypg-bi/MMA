import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ModelAPI } from "../../api/ModelAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { exploreStyles as styles } from "../../styles/explore";
import { addFavorite, clearFavorites, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { confirmAction } from "../../utils/confirm";

const ExploresScreen = () => {
  const router = useRouter();
  const [explores, setExplores] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const fetchExplores = async () => {
    try {
      const data = await ModelAPI.getAllModels();

      const filtered = data.filter(
        (item) => item.designer !== "Traditional" && item.foldingTime >= 5 && item.foldingTime <= 360 && !item.colors.includes("Green")
      );

      const sorted = [...filtered].sort((a, b) => {
        if (a.progress === b.progress) {
          return b.modelName.localeCompare(a.modelName);
        }
        return a.progress - b.progress;
      });

      setExplores(sorted);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  const isFavorite = (model) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === model.id);
  };

  const handleToggleFavorite = (model) => {
    const favorite = isFavorite(model);
    confirmAction(
      favorite ? "Remove Favorite" : "Add to Favorite",
      `Are you sure you want to ${favorite ? "remove" : "add"} ${model.modelName} ${favorite ? "from" : "to"} favorites?`,
      "Confirm",
      async () => {
        const updated = favorite ? await removeFavorite(model.id) : await addFavorite(model);
        setFavorites(updated);
        favorite ? showRemoveFavoriteToast(model.modelName) : showAddFavoriteToast(model.modelName);
      }
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite models?",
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
      fetchExplores();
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
        data={explores}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ItemCard
            // sửa 
            model={item}
            isFavorite={isFavorite(item)}
            onPress={() => goToDetails(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default ExploresScreen;
