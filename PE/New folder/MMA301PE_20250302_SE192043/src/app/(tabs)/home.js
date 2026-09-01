import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { JeAPI } from "../../api/JeAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { homeStyles as styles } from "../../styles/home";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";

const HomeScreen = () => {
  const router = useRouter();
  const [jes, setJes] = useState([]);
  const [allJes, setAllJes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused();

  const fetchJes = async () => {
    try {
      const data = await JeAPI.getAllJes();

      // sửa: tiêu chí sort mặc định (đang là "giảm dần")
      const sortedData = [...data].sort((a, b) => b.percentOff - a.percentOff);

      // sửa: field dùng để nhóm bộ lọc
      const brandSet = new Set(sortedData.map((item) => item.brand));
      setBrands(Array.from(brandSet));

      setAllJes(sortedData);
      setJes(sortedData);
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
      setJes(allJes);
    } else { 
      setJes(allJes.filter((item) => item.brand === brand));
    }
  };

  // sửa: field 
  const isFavorite = (je) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === je.id);
  };

  const handleToggleFavorite = async (je) => {
    // sửa: field 
    if (isFavorite(je)) {
      const updated = await removeFavorite(je.id);
      setFavorites(updated);
      showRemoveFavoriteToast(je.jeName);
    } else {
      const updated = await addFavorite(je);
      setFavorites(updated);
      showAddFavoriteToast(je.jeName);
    }
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[id]", params: { id: String(item.id), item: JSON.stringify(item) } });
  };

  useEffect(() => {
    fetchJes();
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
        data={jes}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ItemCard
            // sửa
            je={item}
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
