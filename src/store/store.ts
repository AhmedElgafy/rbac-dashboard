import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import authUserReducer from "./authUserSlice";
import clientsReducer from "./clientSlice";
// ...

export const store = configureStore({
  reducer: {
    // posts: postsReducer,
    clients: clientsReducer,
    authUser: authUserReducer,
    user: userReducer,
  },
});
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
