import { useCallback, useEffect, useState, useRef } from "react"
import Cards from "./components/Cards"
import GameHeader from "./components/GameHeader"

import './App.css'

function App() {
  const ROUND_TIME = 20;
  const numberOfCards = 10;
  
  const makeInitialPlayers = () => [
    { name: 'Player 1', best: 0, time: Infinity },
    { name: 'Player 2', best: 0, time: Infinity }];
  
  const [phase, setPhase] = useState('mode');
  const [gameMode, setGameMode] = useState(null);
  const [players, setPlayers] = useState(makeInitialPlayers);
  const [activePlayer, setActivePlayer] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const endTurnRef = useRef();
  
  endTurnRef.current = endTurn;


  useEffect(() => {
    if (phase !== 'playing') return


    if (timeLeft <= 0) {
      endTurnRef.current();
      return;
    }

    const id = setTimeout(() => setTimeLeft(t =>  t - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, timeLeft])


  const updateBest = useCallback(() => {
    if (players[activePlayer].best <= score) {
      setPlayers(prev => prev.map((player, i) => 
        i === activePlayer ? {...player, best: score} : player
      ));
    }
  }, [activePlayer, score,])


  function restartGame() {
    setPlayers(makeInitialPlayers());
    setPhase('mode');
  }


  function allCollected() {
    setPlayers(prev => prev.map((player, i) => 
        i === activePlayer ? {...player, best: score + 1, time: ROUND_TIME - timeLeft} : player
      ));
    if (gameMode === 'versus' && activePlayer === 0) {
      startTurn(1);
    } else {
      setPhase('results');
    }
  }
  

  function startTurn(playerNumber) {
    setActivePlayer(playerNumber);
    setScore(0);
    setTimeLeft(ROUND_TIME);
    setPhase('switch');
  }


  function endTurn() {
    updateBest();
    if (gameMode === 'versus' && activePlayer === 0) {
      startTurn(1)
    } else {
      setPhase('results');
    }
  }

  
  function renderPhase() {
    switch(phase) {
      case 'mode':
        return (
          <ModeSelect 
            setGameMode={setGameMode}
            startTurn={startTurn}
          />
        )
      case 'switch':
        return (
          <button onClick={() => setPhase('playing')}>{players[activePlayer].name}, ready?</button>
        )
      case 'results':
        return (
          <Results
            gameMode={gameMode}
            players={players}
            restartGame={restartGame}
            getWinner={getWinner}
          />)
      default:
        return null;
    }
  }

  return (
    <div className="outer-container">
      {phase === 'playing' ? (
        <>
          <GameHeader 
            score={score}
            timeLeft={timeLeft}
            player={players[activePlayer]}
          />
          <Cards 
            score={score}
            setScore={setScore}
            updateBest={updateBest}
            allCollected={allCollected}
            numberOfCards={numberOfCards}
          />
          <div className='rules'>Get points by clicking on a card, but never click the same card more than once!</div>
        </>
      ) : (<div className="centered">
            {renderPhase()}
          </div>)}
    </div>
  )
}

function ModeSelect( { setGameMode, startTurn } ) {
  return (
    <div className='buttons'>
      <button onClick={() => {
        setGameMode('single');
        startTurn(0);
      }}>
        Single Player
      </button>
      <button onClick={() => {
        setGameMode('versus');
        startTurn(0);
      }}>
        Hot Seat
      </button>
    </div>
  )
}

function Results( { gameMode, players, restartGame } ) {
  function getWinner() {
    if (players[0].best === players[1].best && players[0].time === players[1].time) return "DRAW!"
    if (players[0].best > players[1].best || players[0].best === players[1].best && players[0].time < players[1].time) return "PLAYER 1 WON!"
    if (players[0].best < players[1].best || players[0].best === players[1].best && players[0].time > players[1].time) return "PLAYER 2 WON!"
  }

  return (
    <div className="results">
      <div>
        <div className="results-title">R E S U L T S</div>
        <hr />
      </div>
      {gameMode === 'single' ? 
        <div>You collected {players[0].best} Pokémon {Number.isFinite(players[0].time) ? `in ${players[0].time}s` : ""}!</div>
      :
        <>
          <div className="winner">
            {getWinner()}
          </div>
          <div>Player 1 collected {players[0].best} Pokémon {Number.isFinite(players[0].time) ? `in ${players[0].time}s` : ""}</div>
          <div>Player 2 collected {players[1].best} Pokémon {Number.isFinite(players[1].time) ? `in ${players[1].time}s` : ""}</div>
        </>
      }
      <button className="play-again" onClick={() => restartGame()}>Play Again</button>
    </div>)
}

export default App