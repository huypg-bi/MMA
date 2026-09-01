import React, { useCallback, useState } from "react";
import { SafeAreaView, FlatList, StyleSheet, View, Text, TouchableOpacity, Image, Alert } from "react-native";
import { ProductAPI } from "../api/ProductAPI";
import { addFavorite, getFavorites, removeFavorite } from "../utils/asyncStorage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
const ExploreScreen = () => {
  const navigation = useNavigation();
  const [models, setModels] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const fetchExploreModels = async () => {
    try {
      const data = await ProductAPI.getAllProducts();

      const filteredData = data.filter((item) => {
        const notTraditional = !item.designer.toLowerCase().includes("traditional");
        const validFodingTime = item.foldingTime >= 5 && item.foldingTime <= 360;
        const notGreen = !item.modelName.toLowerCase().includes("green");
        return notTraditional && validFodingTime && notGreen;
      })

      const sortData = [...filteredData].sort((a, b) => {
        if (a.progress !== b.progress) {
          return a.progress - b.progress;
        }

        return b.modelName.localeCompare(a.modelName);
      });

      setModels(sortData);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }


  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  }
  const isFavorite = (product) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === product.id);
  }

  const handleToggleFavorite = (item) => {
    const favorite = isFavorite(item);
    Alert.alert(
      favorite ? "Remove Favorite" : "Add to Favorite",
      `Are you sure you want to ${favorite ? "remove" : "add"} this product ${favorite ? "from" : "to"} favorites?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "confirm", style: "destructive", onPress: () => {
            void (async () => {
              let updateFavorite = [];

              if (favorite) {
                updateFavorite = await removeFavorite(item.id);
              } else {
                updateFavorite = await addFavorite(item);
              }

              setFavorites(Array.isArray(updateFavorite) ? updateFavorite : []);
            })();
          }
        }
      ]
    )
  }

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

  useFocusEffect(
    useCallback(() => {
      fetchExploreModels();
      loadFavorites();
    }, [])
  )

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={models}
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

            <TouchableOpacity
              onPress={() => handleToggleFavorite(item)}
            >
              <Ionicons
                name={isFavorite(item) ? "heart" : "heart-outline"} size={24} color={isFavorite(item) ? "red" : "gray"} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Details", { item })}>
              <Text style={{ fontWeight: "bold", marginTop: 5 }}>
                {item.modelName}
              </Text>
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

export default ExploreScreen;
