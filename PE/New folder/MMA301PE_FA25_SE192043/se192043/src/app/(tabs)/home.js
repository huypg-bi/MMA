import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ModelAPI } from "../../api/ModelAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { homeStyles as styles } from "../../styles/home";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";

const HomeScreen = () => {
  const router = useRouter();
  const [models, setModels] = useState([]);
  const [allModels, setAllModels] = useState([]);
  const [designers, setDesigners] = useState([]);
  const [selectedDesigner, setSelectedDesigner] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused();

  const fetchModels = async () => {
    try {
      const data = await ModelAPI.getAllModels();

      // sửa: tiêu chí sort mặc định (đang là "giảm dần")
      const sortedData = [...data].sort((a, b) => b.foldingTime - a.foldingTime);

      // sửa: field dùng để nhóm bộ lọc
      const designerSet = new Set(sortedData.map((item) => item.designer));
      setDesigners(Array.from(designerSet));

      setAllModels(sortedData);
      setModels(sortedData);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  // sửa: field 
  const handleFilterByDesigner = (designer) => {
    setSelectedDesigner(designer);
    if (designer === "All") {
      setModels(allModels);
    } else { 
      setModels(allModels.filter((item) => item.designer === designer));
    }
  };

  // sửa: field 
  const isFavorite = (model) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === model.id);
  };

  const handleToggleFavorite = async (model) => {
    // sửa: field 
    if (isFavorite(model)) {
      const updated = await removeFavorite(model.id);
      setFavorites(updated);
      showRemoveFavoriteToast(model.modelName);
    } else {
      const updated = await addFavorite(model);
      setFavorites(updated);
      showAddFavoriteToast(model.modelName);
    }
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[id]", params: { id: String(item.id), item: JSON.stringify(item) } });
  };

  useEffect(() => {
    fetchModels();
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
        {["All", ...designers].map((designer) => (
          <TouchableOpacity
            key={designer}
            style={[styles.chip, selectedDesigner === designer && styles.chipActive]}
            onPress={() => handleFilterByDesigner(designer)}
          >
            <Text style={[styles.chipText, selectedDesigner === designer && styles.chipTextActive]}>
              {designer}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        // sửa data
        data={models}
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

export default HomeScreen;
