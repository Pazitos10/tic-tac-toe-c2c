import Player1 from '../../assets/images/astronauta-1.webp'
import Player2 from '../../assets/images/astronauta-2.webp'

const GameInfo = ({ status, winner, xIsNext }) => {
  return (
    <section data-c2c="GameInfo.js|section#27"  className="game-information">
      {xIsNext && !winner ? (
        <h3 data-c2c="GameInfo.js|h3#28"  className="player-x">It's your turn, player X</h3>
      ) : !xIsNext && !winner ? (
        <h3 data-c2c="GameInfo.js|h3#29"  className="player-o">Now you, player O! </h3>
      ) : winner && status === 'Winner: X' ? (
        <h3 data-c2c="GameInfo.js|h3#30"  className="player-x">Nice! I won! </h3>
      ) : (
        <h3 data-c2c="GameInfo.js|h3#31"  className="player-o">Wohoo! I made it!</h3>
      )}
      <div data-c2c="GameInfo.js|div#32"  className='friends'>
        <img src={Player1}/>
        <img src={Player2}/>
      </div>
      <div className="rules-button-container">
          <a 
            href="https://en.wikipedia.org/wiki/Tic-tac-toe" 
            target="_blank" 
            rel="noopener noreferrer"
            className="rules-link"
          >
            <button data-c2c="GameInfo.js|button#33" className="rules-button">
              Game Rules
            </button>
          </a>
        </div>
    </section>
  )
}

export default GameInfo
