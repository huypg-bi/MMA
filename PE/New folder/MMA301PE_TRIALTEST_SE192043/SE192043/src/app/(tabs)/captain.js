import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PlayerAPI } from "../../api/PlayerAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { captainStyles as styles } from "../../styles/captain";
import { getAge } from "../../utils/age";
import { addFavorite, clearFavorites, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { confirmAction } from "../../utils/confirm";

const CaptainsScreen = () => {
  const router = useRouter();
  const [captains, setCaptains] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const fetchCaptains = async () => {
    try {
      const data = await PlayerAPI.getAllPlayers();

      // sửa: điều kiện lọc 
      const filtered = data.filter(
        (item) => item.isCaptain === true && getAge(item.YoB) > 34
      );

      // sửa: sort giảm dần 
      const sorted = [...filtered].sort((a, b) => a.MinutesPlayed - b.MinutesPlayed);

      setCaptains(sorted);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  const isFavorite = (player) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === player.id);
  };

  const handleToggleFavorite = (player) => {
    const favorite = isFavorite(player);
    confirmAction(
      favorite ? "Remove Favorite" : "Add to Favorite",
      `Are you sure you want to ${favorite ? "remove" : "add"} ${player.playerName} ${favorite ? "from" : "to"} favorites?`,
      "Confirm",
      async () => {
        const updated = favorite ? await removeFavorite(player.id) : await addFavorite(player);
        setFavorites(updated);
        favorite ? showRemoveFavoriteToast(player.playerName) : showAddFavoriteToast(player.playerName);
      }
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite players?",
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
      fetchCaptains();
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
        data={captains}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ItemCard
            // sửa 
            player={item}
            isFavorite={isFavorite(item)}
            onPress={() => goToDetails(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default CaptainsScreen;
