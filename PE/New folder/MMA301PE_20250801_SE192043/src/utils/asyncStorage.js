import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITE_KEY = "@favorite_handbags";

export const getFavorites = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(FAVORITE_KEY);
    if (!jsonValue) return [];
    const parsed = JSON.parse(jsonValue);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.log("Lỗi khi tải sản phẩm:", error);
    return [];
  }
};

export const saveJes = async (list) => {
  try {
    const jsonValue = JSON.stringify(list);
    await AsyncStorage.setItem(FAVORITE_KEY, jsonValue);
  } catch (error) {
    console.log("Lỗi khi lưu sản phẩm:", error);
  }
};

export const addFavorite = async (handbag) => {
  try {
    const favorites = await getFavorites();
    const exists = favorites.some((item) => item.id === handbag.id);
    if (exists) return favorites;
    const updatedFavorites = [...favorites, handbag];
    await saveJes(updatedFavorites);
    return updatedFavorites;
  } catch (error) {
    console.log("Lỗi khi thêm sản phẩm:", error);
    return await getFavorites();
  }
};

export const removeFavorite = async (handbagId) => {
  try {
    const favorites = await getFavorites();
    const updatedFavorites = favorites.filter((item) => item.id !== handbagId);
    await saveJes(updatedFavorites);
    return updatedFavorites;
  } catch (error) {
    console.log("Lỗi khi xóa sản phẩm:", error);
    return await getFavorites();
  }
};

export const clearFavorites = async () => {
  try {
    await AsyncStorage.removeItem(FAVORITE_KEY);
    return [];
  } catch (error) {
    console.log("Lỗi khi xóa tất cả sản phẩm:", error);
  }
};

export const saveFavorites = saveJes;
