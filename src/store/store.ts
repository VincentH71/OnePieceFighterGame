import { configureStore } from "@reduxjs/toolkit";
import playerOneReducer from "./reducers/PlayerOne/playerOneReducer";
import playerTwoReducer from "./reducers/PlayerTwo/playerTwoReducer";

const store = configureStore({
  devTools: true,
  reducer: {
    PlayerOne: playerOneReducer,
    PlayerTwo: playerTwoReducer,
  },
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

export default store;
