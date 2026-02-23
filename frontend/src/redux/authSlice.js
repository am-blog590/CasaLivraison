import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import client from "../api/client";
import { Alert } from "react-native";

const AUTH_STORAGE_KEY = "@casalivraison_auth";

// ─── Helper: save / clear auth in AsyncStorage ────────────────────────────────
const saveAuthToStorage = async (token, user) => {
  try {
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, user }));
  } catch (e) {
    console.warn("AsyncStorage save error:", e);
  }
};

const clearAuthFromStorage = async () => {
  try {
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (e) {
    console.warn("AsyncStorage clear error:", e);
  }
};

// ─── Thunk: restore session on app launch ─────────────────────────────────────
export const restoreToken = createAsyncThunk(
  "auth/restoreToken",
  async (_, { rejectWithValue }) => {
    try {
      const raw = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;

      const { token, user } = JSON.parse(raw);
      if (!token || !user) return null;

      // Re-attach token to axios so all future requests are authenticated
      client.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      return { token, user };
    } catch (e) {
      console.warn("AsyncStorage restore error:", e);
      return rejectWithValue(null);
    }
  }
);

// ─── Thunk: login ─────────────────────────────────────────────────────────────
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await client.post("/auth/login", { email, password });
      const { token, user } = response.data.data;
      client.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await saveAuthToStorage(token, user);
      return { token, user };
    } catch (error) {
      const message =
        (error.response && typeof error.response.data?.message === "string"
          ? error.response.data.message
          : null) ||
        (typeof error.message === "string" ? error.message : null) ||
        "Network error or server unreachable";
      Alert.alert("Login Failed", message);
      return rejectWithValue(message);
    }
  }
);

// ─── Thunk: register ──────────────────────────────────────────────────────────
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await client.post("/auth/register", userData);
      const { token, user } = response.data.data;
      client.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await saveAuthToStorage(token, user);
      return { token, user };
    } catch (error) {
      const message =
        (error.response && typeof error.response.data?.message === "string"
          ? error.response.data.message
          : null) ||
        (typeof error.message === "string" ? error.message : null) ||
        "Registration failed. Please try again.";
      Alert.alert("Registration Failed", message);
      return rejectWithValue(message);
    }
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,        // login / register loading
    restoring: true,       // true while reading AsyncStorage on launch
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      delete client.defaults.headers.common["Authorization"];
      clearAuthFromStorage();
    },
  },
  extraReducers: (builder) => {
    builder
      // ── restoreToken ──────────────────────────────────────────────────────
      .addCase(restoreToken.pending, (state) => {
        state.restoring = true;
      })
      .addCase(restoreToken.fulfilled, (state, action) => {
        state.restoring = false;
        if (action.payload) {
          state.isAuthenticated = true;
          state.token = action.payload.token;
          state.user = action.payload.user;
        }
      })
      .addCase(restoreToken.rejected, (state) => {
        state.restoring = false;
      })

      // ── loginUser ─────────────────────────────────────────────────────────
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ── registerUser ──────────────────────────────────────────────────────
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
