import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HandbagAPI } from "../../api/HandbagAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { homeStyles as styles } from "../../styles/home";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";

const HomeScreen = () => {
  const router = useRouter();
  const [handbags, setHandbags] = useState([]);
  const [allHandbags, setAllHandbags] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused();

  const fetchHandbags = async () => {
    try {
      const data = await HandbagAPI.getAllHandbags();

      // sửa: tiêu chí sort mặc định (đang là "giảm dần")
      const sortedData = [...data].sort((a, b) => b.cost - a.cost);

      // sửa: field dùng để nhóm bộ lọc
      const brandSet = new Set(sortedData.map((item) => item.brand));
      setBrands(Array.from(brandSet));

      setAllHandbags(sortedData);
      setHandbags(sortedData);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  // sửa: field 
  const handleFilterByBrand = (brand) => {
    setSelectedBrand(brand);
    if (brand === "All") {
      setHandbags(allHandbags);
    } else { 
      setHandbags(allHandbags.filter((item) => item.brand === brand));
    }
  };

  // sửa: field 
  const isFavorite = (handbag) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === handbag.id);
  };

  const handleToggleFavorite = async (handbag) => {
    // sửa: field 
    if (isFavorite(handbag)) {
      const updated = await removeFavorite(handbag.id);
      setFavorites(updated);
      showRemoveFavoriteToast(handbag.handbagName);
    } else {
      const updated = await addFavorite(handbag);
      setFavorites(updated);
      showAddFavoriteToast(handbag.handbagName);
    }
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[id]", params: { id: String(item.id), item: JSON.stringify(item) } });
  };

  useEffect(() => {
    fetchHandbags();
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
        {["All", ...brands].map((brand) => (
          <TouchableOpacity
            key={brand}
            style={[styles.chip, selectedBrand === brand && styles.chipActive]}
            onPress={() => handleFilterByBrand(brand)}
          >
            <Text style={[styles.chipText, selectedBrand === brand && styles.chipTextActive]}>
              {brand}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        // sửa data
        data={handbags}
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

export default HomeScreen;
