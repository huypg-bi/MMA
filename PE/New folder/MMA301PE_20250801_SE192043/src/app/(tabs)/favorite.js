import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ItemCard from "../../components/ItemCard";
import { showRemoveFavoriteToast } from "../../components/Toast";
import { favoriteStyles as styles } from "../../styles/favorite";
import { clearFavorites, getFavorites, removeFavorite } from "../../utils/asyncStorage";
import { confirmAction } from "../../utils/confirm";

const FavoriteScreen = () => {
  const router = useRouter();

  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  const handleRemoveFavorite = (handbag) => {
    confirmAction(
      "Remove Favorite",
      `Are you sure you want to remove from favorites?`,
      "Remove",
      async () => {
        const updated = await removeFavorite(handbag.id);
        setFavorites(updated);
        showRemoveFavoriteToast(handbag.handbagName);
      }
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite ?",
      "Clear",
      async () => {
        const updated = await clearFavorites();
        setFavorites(updated);
      }
    );
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[id]", params: { id: String(item.id), item: JSON.stringify(item) } });
  };

  return (
    <SafeAreaView style={styles.container}>
      {favorites.length > 0 && (
        <TouchableOpacity onPress={handleClearAll} style={styles.clearAllButton}>
          <Text style={styles.clearAllText}>Clear All</Text>
        </TouchableOpacity>
      )}
      {favorites.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No favorite yet.</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          numColumns={2}
          columnWrapperStyle={styles.row}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ItemCard
              handbag={item}
              onPress={() => goToDetails(item)}
              onRemove={() => handleRemoveFavorite(item)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default FavoriteScreen;
