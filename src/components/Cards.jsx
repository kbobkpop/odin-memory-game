import { useState } from 'react'
import { usePokemonCards } from "./usePokemonCards"
import shuffle from '../utils/shuffle.js'

export default function Cards( { score, setScore, updateBest, numberOfCards, allCollected } ) {  
  const [clicked, setClicked] = useState(new Set());
  const [cards, setCards] = usePokemonCards(numberOfCards);

  function clickCard(id) {
    if (clicked.has(id)) {
      updateBest();
      setScore(0);
      setClicked(new Set());
      setCards(prev => shuffle(prev));
    } else if (clicked.size === numberOfCards - 1) {
      allCollected();
    } else {
      setClicked(prev => new Set(prev).add(id));
      setScore(prev => prev + 1);
      setCards(prev => shuffle(prev));
    }
  }

  return (
    <div className="cards-container">
      {cards ? cards.map( card =>
      <Card 
        key={card.id}
        card={card}
        onClick={() => clickCard(card.id)}
      />
      ) : <div>Loading...</div>}
    </div>
  )
}

function Card( { onClick, card } ) {
  return (
    <div 
      className='pokemon-card'
      onClick={onClick}
    >
      <div className="card-inner">
        <div>{card.name}</div>
        <img alt={card.name} src={card.image} />
      </div>  
    </div>
  )
}