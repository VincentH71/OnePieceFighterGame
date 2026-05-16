import { type FC, useCallback } from 'react';
import playerOneAtk from './store/action/PlayerOne/playerOneAtk';
import playerOneAtkSpe from './store/action/PlayerOne/playerOneAtkSpe';
import playerOneHeal from './store/action/PlayerOne/playerOneHeal';
import playerOneDef from './store/action/PlayerOne/playerOneDef';
import playerTwoAtk from './store/action/playerTwo/playerTwoAtk';
import playerTwoAtkSpe from './store/action/playerTwo/playerTwoAtkSpe';
import playerTwoHeal from './store/action/playerTwo/playerTwoHeal';
import playerTwoDef from './store/action/playerTwo/playerTwoDef';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store/store';
import reset from './store/action/PlayerOne/reset';
import './App.scss';

const App: FC = () => {
  const { hpPlayerOne } = useSelector((store: RootState) => store.PlayerOne);

  const { hpPlayerTwo } = useSelector((store: RootState) => store.PlayerTwo);

  const dispatch: AppDispatch = useDispatch();

  const handlePlayerOneAtk = useCallback(() => {
    dispatch(playerOneAtk());
    console.log('attaque');
  }, [dispatch]);

  const handlePlayerOneAtkSpe = useCallback(() => {
    dispatch(playerOneAtkSpe());
    console.log('attaque spe');
  }, [dispatch]);

  const handlePlayerOneHeal = useCallback(() => {
    dispatch(playerOneHeal());
    console.log('heal');
  }, [dispatch]);

  const handlePlayerOneDef = useCallback(() => {
    dispatch(playerOneDef());
    console.log('def');
  }, [dispatch]);

  const handlePlayerTwoAtk = useCallback(() => {
    dispatch(playerTwoAtk());
    console.log('attaque 2');
  }, [dispatch]);

  const handlePlayerTwoAtkSpe = useCallback(() => {
    dispatch(playerTwoAtkSpe());
    console.log('attaque spe 2');
  }, [dispatch]);

  const handlePlayerTwoHeal = useCallback(() => {
    dispatch(playerTwoHeal());
    console.log('heal 2');
  }, [dispatch]);

  const handlePlayerTwoDef = useCallback(() => {
    dispatch(playerTwoDef());
    console.log('def 2');
  }, [dispatch]);

  const handleReset = useCallback(() => {
    dispatch(reset());
    console.log('reset');
  }, [dispatch]);

  return (
    <>
    <div id="container">
      <div>
        <div id='NameP1'>
        <h2>Player One</h2>
        <h3>{hpPlayerOne}</h3>
        </div>
        <img src="/one-piece-pixel-removebg-preview.png" alt="aa" />
        <div className="button">
          <button onClick={handlePlayerOneAtk}>Attaque</button>
          <button onClick={handlePlayerOneAtkSpe}>Attaque Spe</button>
          <button onClick={handlePlayerOneHeal}>Heal</button>
          <button onClick={handlePlayerOneDef}>Def</button>
        </div>
      </div>

      <div>
        <div id='NameP2'>
        <h2>Player Two</h2>
        <h3>{hpPlayerTwo}</h3>
        </div>
        
        <img
          src="/im_sama_gunko_form_one_piece_pixel_art_by_krisway222_djyahmd-pre__1_-removebg-preview.png"
          alt="aa"
        />
        <div className='button'>
        <button onClick={handlePlayerTwoAtk}>Attaque</button>
        <button onClick={handlePlayerTwoAtkSpe}>Attaque Spe</button>
        <button onClick={handlePlayerTwoHeal}>Heal</button>
        <button onClick={handlePlayerTwoDef}>Def</button>
        </div>

      </div>

      
    </div>
    <div id='reset'>
    <button onClick={handleReset}>Reset</button>
  </div>
  </>
  );
};

export default App;
