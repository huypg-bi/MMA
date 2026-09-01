import { apiClient } from "./APIClient";

export const FoodAPI = {
  async getAllFoods() {
    const res = await apiClient.get("/");
    console.log("API Response:", res.data);
    return res.data;
  },

  async getFoodById(id) {
    const res = await apiClient.get(`/${id}`);
    return res.data;
  },

  async createFood(data) {
    const res = await apiClient.post("/", data);
    return res.data;
  },

  async updateFood(id, data) {
    const res = await apiClient.put(`/${id}`, data);
    return res.data;
  },

  async deleteFood(id) {
    const res = await apiClient.delete(`/${id}`);
    return res.data;
  }
};