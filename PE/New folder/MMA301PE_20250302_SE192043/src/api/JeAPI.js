import { apiClient } from "./APIClient";

export const JeAPI = {
  async getAllJes() {
    const res = await apiClient.get("/");
    console.log("API Response:", res.data);
    return res.data;
  },

  async getJeById(id) {
    const res = await apiClient.get(`/${id}`);
    return res.data;
  },

  async createJe(data) {
    const res = await apiClient.post("/", data);
    return res.data;
  },

  async updateJe(id, data) {
    const res = await apiClient.put(`/${id}`, data);
    return res.data;
  },

  async deleteJe(id) {
    const res = await apiClient.delete(`/${id}`);
    return res.data;
  }
};