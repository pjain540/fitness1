import { configureStore } from "@reduxjs/toolkit";
import fitSphereReducer from "./fitSphereSlice";

export const store = configureStore({
  reducer: {
    fitSphere: fitSphereReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
