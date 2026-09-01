import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FoodAPI } from "../../api/FoodAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { homeStyles as styles } from "../../styles/home";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";

const HomeScreen = () => {
  const router = useRouter();
  const [foods, setFoods] = useState([]);
  const [allFoods, setAllFoods] = useState([]);
  const [nations, setNations] = useState([]);
  const [selectedNation, setSelectedNation] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused();

  const fetchFoods = async () => {
    try {
      const data = await FoodAPI.getAllFoods();

      // sửa: tiêu chí sort mặc định (đang là "giảm dần")
      const sortedData = [...data].sort((a, b) => b.calories - a.calories);

      // sửa: field dùng để nhóm bộ lọc
      const nationSet = new Set(sortedData.map((item) => item.nation));
      setNations(Array.from(nationSet));

      setAllFoods(sortedData);
      setFoods(sortedData);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  // sửa: field 
  const handleFilterByNation = (nation) => {
    setSelectedNation(nation);
    if (nation === "All") {
      setFoods(allFoods);
    } else { 
      setFoods(allFoods.filter((item) => item.nation === nation));
    }
  };

  // sửa: field 
  const isFavorite = (food) => {
    return Array.isArray(favorites) && favorites.some((item) => item._id === food._id);
  };

  const handleToggleFavorite = async (food) => {
    // sửa: field 
    if (isFavorite(food)) {
      const updated = await removeFavorite(food._id);
      setFavorites(updated);
      showRemoveFavoriteToast(food.foodName);
    } else {
      const updated = await addFavorite(food);
      setFavorites(updated);
      showAddFavoriteToast(food.foodName);
    }
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[_id]", params: { _id: String(item._id), item: JSON.stringify(item) } });
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  useEffect(() => {
    if (isFocused) {
      loadFavorites();
    }
  }, [isFocused]);

  return (
    // sửa tên field 
    <SafeAreaView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
        {["All", ...nations].map((nation) => (
          <TouchableOpacity
            key={nation}
            style={[styles.chip, selectedNation === nation && styles.chipActive]}
            onPress={() => handleFilterByNation(nation)}
          >
            <Text style={[styles.chipText, selectedNation === nation && styles.chipTextActive]}>
              {nation}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        // sửa data
        data={foods}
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

export default HomeScreen;
