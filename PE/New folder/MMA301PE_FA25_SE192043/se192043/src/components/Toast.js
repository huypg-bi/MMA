import Toast from "react-native-toast-message";

export const showAddFavoriteToast = (modelName) => {
  Toast.show({
    type: "success",
    text1: "Added to Favorites",
    text2: `${modelName} added to your favorites!`,
    position: "top",
  });
};

export const showRemoveFavoriteToast = (modelName) => {
  Toast.show({
    type: "info",
    text1: "Removed from Favorites",
    text2: `${modelName} removed from your favorites!`,
    position: "top",
  });
};
