import { useState, useEffect} from 'react';
import shuffle from '../utils/shuffle';

export function usePokemonCards(count = 12) {
    const [cards, setCards] = useState(null)

    useEffect(() => {
        async function fetchPokemon() {
            const ids = Array.from({ length: count }, (_, i) => i + 1);  // [1..count]
            const data = await Promise.all(
                ids.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
                .then(res => res.json()))
            );
            const pokemonCards = data.map(p => ({
                id: p.id,
                name: p.name.charAt(0).toUpperCase() + p.name.slice(1),
                image: p.sprites.front_default
            }));
            setCards(shuffle(pokemonCards));
        }
        fetchPokemon();
    }, []);

    return [cards, setCards];
}