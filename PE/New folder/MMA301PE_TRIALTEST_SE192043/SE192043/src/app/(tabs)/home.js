import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PlayerAPI } from "../../api/PlayerAPI";
import ItemCard from "../../components/ItemCard";
import { showAddFavoriteToast, showRemoveFavoriteToast } from "../../components/Toast";
import { homeStyles as styles } from "../../styles/home";
import { addFavorite, getFavorites, removeFavorite } from "../../utils/asyncStorage";

const HomeScreen = () => {
  const router = useRouter();
  const [players, setPlayers] = useState([]);
  const [allPlayers, setAllPlayers] = useState([]);
  const [teams, setNations] = useState([]);
  const [selectedNation, setSelectedNation] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused();

  const fetchPlayers = async () => {
    try {
      const data = await PlayerAPI.getAllPlayers();

      // sửa: tiêu chí sort mặc định (đang là "giảm dần")
      const sortedData = [...data].sort((a, b) => b.id - a.id);

      // sửa: field dùng để nhóm bộ lọc
      const teamSet = new Set(sortedData.map((item) => item.team));
      setNations(Array.from(teamSet));

      setAllPlayers(sortedData);
      setPlayers(sortedData);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const loadFavorites = async () => {
    const favoriteData = await getFavorites();
    setFavorites(Array.isArray(favoriteData) ? favoriteData : []);
  };

  // sửa: field 
  const handleFilterByNation = (team) => {
    setSelectedNation(team);
    if (team === "All") {
      setPlayers(allPlayers);
    } else { 
      setPlayers(allPlayers.filter((item) => item.team === team));
    }
  };

  // sửa: field 
  const isFavorite = (player) => {
    return Array.isArray(favorites) && favorites.some((item) => item.id === player.id);
  };

  const handleToggleFavorite = async (player) => {
    // sửa: field 
    if (isFavorite(player)) {
      const updated = await removeFavorite(player.id);
      setFavorites(updated);
      showRemoveFavoriteToast(player.playerName);
    } else {
      const updated = await addFavorite(player);
      setFavorites(updated);
      showAddFavoriteToast(player.playerName);
    }
  };

  const goToDetails = (item) => {
    router.push({ pathname: "/details/[id]", params: { id: String(item.id), item: JSON.stringify(item) } });
  };

  useEffect(() => {
    fetchPlayers();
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
        {["All", ...teams].map((team) => (
          <TouchableOpacity
            key={team}
            style={[styles.chip, selectedNation === team && styles.chipActive]}
            onPress={() => handleFilterByNation(team)}
          >
            <Text style={[styles.chipText, selectedNation === team && styles.chipTextActive]}>
              {team}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        // sửa data
        data={players}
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

export default HomeScreen;
