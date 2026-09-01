import { apiClient } from "./APIClient";

export const HandbagAPI = {
  async getAllHandbags() {
    const res = await apiClient.get("/");
    console.log("API Response:", res.data);
    return res.data;
  },

  async getHandbagById(id) {
    const res = await apiClient.get(`/${id}`);
    return res.data;
  },

  async createHandbag(data) {
    const res = await apiClient.post("/", data);
    return res.data;
  },

  async updateHandbag(id, data) {
    const res = await apiClient.put(`/${id}`, data);
    return res.data;
  },

  async deleteHandbag(id) {
    const res = await apiClient.delete(`/${id}`);
    return res.data;
  }
};