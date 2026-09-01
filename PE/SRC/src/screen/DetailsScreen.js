"use client";

import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { addFavorite, getFavorites, removeFavorite, saveFavorites } from "../utils/asyncStorage";
import { showSuccessToast, showInfoRemoveToast } from "../components/Toast";
import { formatTime } from "../utils/formatTime";
import { useNavigation } from "@react-navigation/native";

const DetailsScreen = ({ route }) => {
  const { item } = route.params;
  const navigation = useNavigation();
  const [isFavorite, setIsFavorite] = useState(false);

  const checkFavoriteStatus = async () => {
    const favorites = await getFavorites();
    const exists = favorites.some((fav) => fav.id === item.id);
    setIsFavorite(exists);
  }

  const toggleFavorite = async () => {

    if (isFavorite) {
      await removeFavorite(item.id);
      setIsFavorite(false);
    } else {
      await addFavorite(item);
      setIsFavorite(true);
    }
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

  console.log("Received item in DetailsScreen:", item);

  return (
    <ScrollView style={styles.container}>

      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }
        }
      >
        <Text>
          Back
        </Text>
      </TouchableOpacity>

      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <Image source={{ uri: item.imageUri }} style={styles.image} />

      <TouchableOpacity
        onPress={toggleFavorite}
      >
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={28}
          color={isFavorite ? "#e53935" : "#333"}
          // style={styles.heart}
          onPress={toggleFavorite}
        />
      </TouchableOpacity>

      <View>
        <Text>
          {item.modelName}
        </Text>
        <Text>
          Designer: {item.designer}
        </Text>
        <Text>
          Folding Time: {formatTime(item.foldingTime)}
        </Text>
        <Text>
          Difficulty: {item.difficulty}
        </Text>
        <Text>
          Colors: {item.colors.map(color => color).join(", ")}
        </Text>
        {renderSingleSheet(item.isSingleSheet)}
        <Text>
          Progress: {Math.round(item.progress * 100)}%
        </Text>

      </View>
    </ScrollView>
  );
};

//  {
//         "id": "1",
//         "modelName": "Traditional Crane",
//         "foldingTime": 30,
//         "difficulty": "Easy",
//         "colors": [
//             "White",
//             "Red"
//         ],
//         "isSingleSheet": true,
//         "imageUri": "https://origami.me/wp-content/uploads/2017/04/crane.jpeg",
//         "designer": "Traditional",
//         "progress": 0.90
//     },

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
  heart: {
    position: "absolute",
    top: 16,
    right: 16,
  },
  infoBox: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    color: "#333",
  },
  topMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  priceHighlight: {
    fontSize: 20,
    fontWeight: "700",
    color: "#e53935",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "600",
  },
  badgeFree: {
    backgroundColor: "#e6f7ff",
    color: "#0077cc",
  },
  badgePaid: {
    backgroundColor: "#f5f5f5",
    color: "#555",
  },
  detailsContainer: {
    marginTop: 8,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  detailLabel: {
    flex: 1,
    fontSize: 14,
    color: "#666",
  },
  detailValue: {
    flex: 2,
    textAlign: "right",
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  addToCartButton: {
    backgroundColor: "#6200ee",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    marginTop: 10,
  },
});

export default DetailsScreen;
