import React, { useEffect, useState } from "react";
import { SafeAreaView, FlatList, StyleSheet, View, Text, TouchableOpacity, Image } from "react-native";
import { ProductAPI } from "../api/ProductAPI";
import { addFavorite, getFavorites, removeFavorite } from "../utils/asyncStorage";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
const HomeScreen = () => {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [designers, setDesigners] = useState([]);
  const [selectedValue, setSelectedValue] = useState("");
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused(); // Dùng để kiểm tra khi màn hình được focus lại sau khi thêm vào yêu thích
  const fetchProducts = async () => {
    try {
      const data = await ProductAPI.getAllProducts();

      const sortedData = [...data].sort((a, b) => b.foldingTime - a.foldingTime);

      const designerSet = new Set(sortedData.map((item) => item.designer));
      setDesigners(Array.from(designerSet));

      setAllProducts(sortedData);
      setProducts(sortedData);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };


  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  }

  const handleFilter = (value) => {
    setSelectedValue(value);
    if (value === "All") {
      setProducts(allProducts);
    } else {
      const filtered = allProducts.filter((item) => item.designer === value);
      setProducts(filtered);
    }
  }

  const isFavorite = (product) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === product.id);
  }

  const handleToggleFavorite = async (product) => {
    let updateFavorite = [];

    if (isFavorite(product)) {
      updateFavorite = await removeFavorite(product.id);
    } else {
      updateFavorite = await addFavorite(product);
    }

    setFavorites(updateFavorite);
  }

  useEffect(() => {

    fetchProducts();
  }, []);

  useEffect(() => {
    if (isFocused) {
      loadFavorites();
    }
  }, [isFocused]);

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
      <View>
        <Text>
          Filter by designer
        </Text>
        <Picker
          selectedValue={selectedValue}
          onValueChange={(itemValue) => handleFilter(itemValue)}
        >
          <Picker.Item label="All" value="All" />
          {designers.map((designer) => (
            <Picker.Item key={designer} label={designer} value={designer} />
          ))}
        </Picker>
      </View>

      <FlatList
        data={products}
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

            <TouchableOpacity>
              <Ionicons name={isFavorite(item) ? "heart" : "heart-outline"} size={24} color={isFavorite(item) ? "red" : "gray"} onPress={() => handleToggleFavorite(item)} />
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

export default HomeScreen;
