import { createReducer } from '@reduxjs/toolkit';
import playerOneAtk from '../../action/PlayerOne/playerOneAtk';
import playerOneAtkSpe from '../../action/PlayerOne/playerOneAtkSpe';
import playerTwoHeal from '../../action/playerTwo/playerTwoHeal';
import playerTwoDef from '../../action/playerTwo/playerTwoDef';
import reset from '../../action/PlayerOne/reset';

type PlayersReducerData = {
  hpPlayerOne: number;
  hpPlayerTwo: number;
};

const initialState: PlayersReducerData = {
  hpPlayerOne: 100,
  hpPlayerTwo: 100,
};

const PlayerTwoReducer = createReducer<PlayersReducerData>(
  initialState,
  (builder) => {
    builder
      .addCase(playerOneAtk, (state) => {
        state.hpPlayerTwo = Math.max(0, state.hpPlayerTwo - 15);
      })
      .addCase(playerOneAtkSpe, (state) => {
        state.hpPlayerTwo = Math.max(0, state.hpPlayerTwo - 45);
      })
      .addCase(playerTwoHeal, (state) => {
        state.hpPlayerTwo = Math.min(100, state.hpPlayerTwo + 25);
      })
      .addCase(playerTwoDef, (state) => {
        state.hpPlayerTwo = Math.min(100, state.hpPlayerTwo + 10);
      })
      .addCase(reset, () => initialState);
  }
);

export default PlayerTwoReducer;
