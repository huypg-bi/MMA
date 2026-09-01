import Toast from "react-native-toast-message";

export const showAddFavoriteToast = (jeName) => {
  Toast.show({
    type: "success",
    text1: "Added to Favorites",
    text2: `${jeName} added to your favorites!`,
    position: "top",
  });
};

export const showRemoveFavoriteToast = (jeName) => {
  Toast.show({
    type: "info",
    text1: "Removed from Favorites",
    text2: `${jeName} removed from your favorites!`,
    position: "top",
  });
};
