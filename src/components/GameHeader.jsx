export default function GameHeader({ score, timeLeft, player }) {

  return (
    <div className='game-header'>
      <div className='header-top-row'>
        <div className="top-left-corner">
          <div className='headline'>
            Pokémon Memory Game
          </div>
          <div>
            {player.name} plays
          </div>
        </div>
        <div className='timer'>
          {timeLeft}
        </div>
        <div className='score-board'>
            <div>Best score: </div><div>{player.best}</div>
            <div>Current score: </div><div>{score}</div>
        </div>
      </div>
    </div>
  )
}