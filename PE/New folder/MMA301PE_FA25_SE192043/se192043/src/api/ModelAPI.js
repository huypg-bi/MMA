import { apiClient } from "./APIClient";

export const ModelAPI = {
  async getAllModels() {
    const res = await apiClient.get("/");
    console.log("API Response:", res.data);
    return res.data;
  },

  async getModelById(id) {
    const res = await apiClient.get(`/${id}`);
    return res.data;
  },

  async createModel(data) {
    const res = await apiClient.post("/", data);
    return res.data;
  },

  async updateModel(id, data) {
    const res = await apiClient.put(`/${id}`, data);
    return res.data;
  },

  async deleteModel(id) {
    const res = await apiClient.delete(`/${id}`);
    return res.data;
  }
};