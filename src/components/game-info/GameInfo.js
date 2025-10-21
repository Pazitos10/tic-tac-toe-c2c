import Player1 from '../../assets/images/astronauta-1.webp'
import Player2 from '../../assets/images/astronauta-2-amarillo.webp'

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
      <div data-c2c="GameInfo.js|div#42" className='rules-container'>
        <a data-c2c="GameInfo.js|a#43" className='button-base rules' href="https://es.wikipedia.org/wiki/Tres_en_l%C3%ADnea" target='_blank' rel="noreferrer" >Reglas del juego</a>
      </div>
    </section>
  )
}

export default GameInfo
