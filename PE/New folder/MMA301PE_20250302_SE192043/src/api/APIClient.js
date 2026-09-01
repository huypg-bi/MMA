import axios from "axios";

const BASE_URL = process.env.EXPO_PUBLIC_BASEURL;
console.log("Using API Base URL:", BASE_URL);
export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});