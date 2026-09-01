import Toast from "react-native-toast-message";

export const showAddFavoriteToast = (playerName) => {
  Toast.show({
    type: "success",
    text1: "Added to Favorites",
    text2: `${playerName} added to your favorites!`,
    position: "top",
  });
};

export const showRemoveFavoriteToast = (playerName) => {
  Toast.show({
    type: "info",
    text1: "Removed from Favorites",
    text2: `${playerName} removed from your favorites!`,
    position: "top",
  });
};
