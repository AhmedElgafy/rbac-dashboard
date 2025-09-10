// src/store/userSlice.ts
import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { User } from "../types/user";

// ✅ Async thunk: fetch users from public/data/users.json
export const fetchUsers = createAsyncThunk<User[]>(
  "users/fetchUsers",
  async () => {
    const res = await fetch("/users.json");
    if (!res.ok) throw new Error("Failed to fetch users");
    return (await res.json()) as User[];
  }
);

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
    deleteUser: (
      state,
      action: PayloadAction<{ id: number; role: string }>
    ) => {
      const { id, role } = action.payload;
      console.log(id, role);
      if (role === "HR") {
        state.users = state.users.filter((u) => u.id !== id);
      }
      // Manager & Sales cannot delete
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export const { updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;
