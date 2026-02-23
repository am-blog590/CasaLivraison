import axios from "axios";
import { Platform } from "react-native";

// LAN IP of the development machine — works for both Android & iOS physical devices
// Android Emulator uses 10.0.2.2 to reach the host machine
const LAN_IP = "192.168.100.145";

const DEV_API_URL =
  Platform.OS === "android" && !__DEV__
    ? `http://192.168.100.145:5000/api/v1`   // Android emulator only
    : `http://${LAN_IP}:5000/api/v1`; // Physical device (iOS or Android) or web

import AsyncStorage from "@react-native-async-storage/async-storage";

const client = axios.create({
  baseURL: DEV_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auto-logout on 401 Unauthorized
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      // Token is dead/invalid, clear it from storage directly
      // This forces the user to log in again on the next app load or focus
      try {
        await AsyncStorage.removeItem("@casalivraison_auth");
        delete client.defaults.headers.common["Authorization"];
      } catch (e) {
        console.warn("Error clearing auth on 401:", e);
      }
    }
    return Promise.reject(error);
  }
);

export default client;
