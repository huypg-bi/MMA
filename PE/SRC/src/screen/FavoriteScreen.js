import React, { useCallback, useEffect, useState } from "react";
import { SafeAreaView, FlatList, StyleSheet, View, Text, TouchableOpacity, Image, Alert } from "react-native";
import { ProductAPI } from "../api/ProductAPI";
import { addFavorite, clearFavorites, getFavorites, removeFavorite } from "../utils/asyncStorage";
import { useFocusEffect, useIsFocused, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
const FavoriteScreen = () => {
  const navigation = useNavigation();

  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  }

  const handleRemoveFavorite = async (productId) => {
    Alert.alert(
      "Remove Favorite",
      "Are you sure you want to remove this product from favorites?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove", style: "destructive", onPress: async () => {
            const updatedFavorites = await removeFavorite(productId);
            setFavorites(updatedFavorites);
          }
        }
      ]
    )
  }

  const handleClearAll = async () => {
    Alert.alert(
      "Clear All Favorites",
      "Are you sure you want to clear all favorite products?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear", style: "destructive", onPress: async () => {
            const updated = await clearFavorites();
            setFavorites(updated);
          }
        }
      ]
    )
  }

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const renderSingleSheet = (value) => {
    return (
      <View style={
        [
          styles.sheetBage,
          value ? styles.singleSheetBage : styles.modularSheetBage,
        ]
      }>
        <Ionicons
          name={value ? "checkmark-circle" : "close-circle"}
          size={14}
          color={value ? "#4caf50" : "#d1d1d1"}
        />
        <Text
          style={[
            styles.sheetText,
            { color: value ? "#4caf50" : "#d1d1d1" },
          ]}
        >
          {value ? "Single Sheet" : "Modular"}
        </Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {favorites.length > 0 && (
        <TouchableOpacity onPress={handleClearAll} style={{ marginBottom: 10, alignSelf: "flex-end" }}>
          <Text style={{ color: "red", fontWeight: "bold" }}>
            Clear All
          </Text>
        </TouchableOpacity>
      )}
      {favorites.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, color: "#777" }}>
            No favorite products yet.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View >
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate("Details", { item });
                }}
              >
                <Image source={{ uri: item.imageUri }} style={styles.image} />
              </TouchableOpacity>

              {/* <TouchableOpacity>
              <Ionicons name={isFavorite(item) ? "heart" : "heart-outline"} size={24} color={isFavorite(item) ? "red" : "gray"} onPress={() => handleToggleFavorite(item)} />
            </TouchableOpacity> */}

              <TouchableOpacity onPress={() => navigation.navigate("Details", { item })}>
                <Text style={{ fontWeight: "bold", marginTop: 5 }}>
                  {item.modelName}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Ionicons name="trash" size={24} color="red" onPress={() => handleRemoveFavorite(item.id)} />
              </TouchableOpacity>

              <View>
                <Text>
                  {Math.round(item.progress * 100)}%
                </Text>
                {renderSingleSheet(item.isSingleSheet)}
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
    color: "#fff",
    letterSpacing: 2,
  },

  image: {
    width: 150,
    height: 200,
    resizeMode: "cover",
  },

  sheetText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: "700",
  },

  sheetBage: {
    marginTop: 8,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  singleSheetBage: {
    backgroundColor: "#e0f2f1",
  },
  modularSheetBage: {
    backgroundColor: "#fce4ec",
  },
});

export default FavoriteScreen;
