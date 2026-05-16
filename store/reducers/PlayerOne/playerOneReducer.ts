import { createReducer } from '@reduxjs/toolkit';
import playerTwoAtk from '../../action/playerTwo/playerTwoAtk';
import playerTwoAtkSpe from '../../action/playerTwo/playerTwoAtkSpe';
import playerOneHeal from '../../action/PlayerOne/playerOneHeal';
import playerOneDef from '../../action/PlayerOne/playerOneDef';
import reset from '../../action/PlayerOne/reset';

type PlayersReducerData = {
  hpPlayerOne: number;
  hpPlayerTwo: number;
};

const initialState: PlayersReducerData = {
  hpPlayerOne: 100,
  hpPlayerTwo: 100,
};

const PlayerOneReducer = createReducer<PlayersReducerData>(
  initialState,
  (builder) => {
    builder
      .addCase(playerTwoAtk, (state) => {
        state.hpPlayerOne = Math.max(0, state.hpPlayerOne - 15);
      })
      .addCase(playerTwoAtkSpe, (state) => {
        state.hpPlayerOne = Math.max(0, state.hpPlayerOne - 45);
      })
      .addCase(playerOneHeal, (state) => {
        state.hpPlayerOne = Math.min(100, state.hpPlayerOne + 25);
      })
      .addCase(playerOneDef, (state) => {
        state.hpPlayerOne = Math.min(100, state.hpPlayerOne + 10);
      })
      .addCase(reset, () => initialState);
  }
);

export default PlayerOneReducer;
