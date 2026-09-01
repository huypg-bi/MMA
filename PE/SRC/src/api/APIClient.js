import axios from "axios";
const BASE_URL = process.env.EXPO_PUBLIC_BASEURL || "https://68f18c52b36f9750dee994d4.mockapi.io/se192043";
console.log("Using API Base URL:", BASE_URL);
export const apiClient = axios.create({
  baseURL: "https://68f18c52b36f9750dee994d4.mockapi.io/se192043",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

