// src/store/authUserSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types/user";

interface AuthState {
  user: User | null;
}

const initialState: AuthState = {
  user: null,
};

const authUserSlice = createSlice({
  name: "authUser",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      localStorage.setItem("token", String(action.payload.id));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
    },
    updateProfile: (
      state,
      action: PayloadAction<Partial<Pick<User, "name" | "phone">>>
    ) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
});

export const { login, logout, updateProfile } = authUserSlice.actions;

export default authUserSlice.reducer;
