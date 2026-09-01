import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITE_KEY = "@favorite_products";

// Lấy danh sách sản phẩm đã lưu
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

// Lưu danh sách sản phẩm
export const saveProducts = async (list) => {
  try {
    const jsonValue = JSON.stringify(list);
    await AsyncStorage.setItem(FAVORITE_KEY, jsonValue);
  } catch (error) {
    console.log("Lỗi khi lưu sản phẩm:", error);
  }
};

// Thêm sản phẩm vào danh sách yêu thích
export const addFavorite = async (product) => {
  try {
    const favorites = await getFavorites();
    const exists = favorites.some((item) => item.id === product.id);
    if (exists) return favorites;
    const updatedFavorites = [...favorites, product];
    await saveProducts(updatedFavorites);
    return updatedFavorites;
  } catch (error) {
    console.log("Lỗi khi thêm sản phẩm:", error);
    return await getFavorites();
  }
};

export const removeFavorite = async (productId) => {
  try {
    const favorites = await getFavorites();
    const updatedFavorites = favorites.filter((item) => item.id !== productId);
    await saveProducts(updatedFavorites);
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

export const saveFavorites = saveProducts;
