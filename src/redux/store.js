import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter";
import themeReducer from "../features/theme";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    theme: themeReducer
  }
});

export default store;