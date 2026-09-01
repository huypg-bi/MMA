import { apiClient } from "./APIClient";

export const PlayerAPI = {
  async getAllPlayers() {
    const res = await apiClient.get("/");
    console.log("API Response:", res.data);
    return res.data;
  },

  async getPlayerById(id) {
    const res = await apiClient.get(`/${id}`);
    return res.data;
  },

  async createPlayer(data) {
    const res = await apiClient.post("/", data);
    return res.data;
  },

  async updatePlayer(id, data) {
    const res = await apiClient.put(`/${id}`, data);
    return res.data;
  },

  async deletePlayer(id) {
    const res = await apiClient.delete(`/${id}`);
    return res.data;
  }
};