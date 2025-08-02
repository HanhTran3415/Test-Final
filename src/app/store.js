import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSlice";
import employeReducer from "../features/employeSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    employe: employeReducer,
  },
});
