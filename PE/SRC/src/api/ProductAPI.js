import { apiClient } from "./APIClient";

export const ProductAPI = {
  async getAllProducts() {
    const res = await apiClient.get("/");
    console.log("API Response:", res.data);
    return res.data;
  },

  async getProductById(id) {
    const res = await apiClient.get(`/${id}`);
    return res.data;
  },

  async createProduct(data) {
    const res = await apiClient.post("/", data);
    return res.data;
  },

  async updateProduct(id, data) {
    const res = await apiClient.put(`/${id}`, data);
    return res.data;
  },

  async deleteProduct(id) {
    const res = await apiClient.delete(`/${id}`);
    return res.data;
  }
};