// src/store/clientSlice.ts
import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Client } from "../types/client";

// ✅ Async thunk: fetch clients from public/data/clients.json
export const fetchClients = createAsyncThunk<Client[]>(
  "clients/fetchClients",
  async () => {
    const res = await fetch("/clients.json");
    if (!res.ok) throw new Error("Failed to fetch clients");
    return (await res.json()) as Client[];
  }
);

interface ClientState {
  clients: Client[];
  loading: boolean;
  error: string | null;
}

const initialState: ClientState = {
  clients: [],
  loading: false,
  error: null,
};

const clientSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    addClient: (state, action: PayloadAction<Client>) => {
      state.clients.push(action.payload);
    },
    deleteClient: (state, action: PayloadAction<number>) => {
      state.clients = state.clients.filter((c) => c.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false;
        state.clients = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export const { addClient, deleteClient } = clientSlice.actions;
export default clientSlice.reducer;
