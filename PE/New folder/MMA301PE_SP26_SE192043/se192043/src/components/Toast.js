import Toast from "react-native-toast-message";

export const showAddFavoriteToast = (foodName) => {
  Toast.show({
    type: "success",
    text1: "Added to Favorites",
    text2: `${foodName} added to your favorites!`,
    position: "top",
  });
};

export const showRemoveFavoriteToast = (foodName) => {
  Toast.show({
    type: "info",
    text1: "Removed from Favorites",
    text2: `${foodName} removed from your favorites!`,
    position: "top",
  });
};
