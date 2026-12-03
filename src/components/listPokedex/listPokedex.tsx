import { useEffect, useState } from "react"
import URL_BASE from "../../database/pokedex"



function ListPokedex() {

    const [pokemons, setPokemons] = useState([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getPokemon() {
            try {
                const data = await fetch(`${URL_BASE}/?limit=100`);
                const res = await data.json();

                const details = await Promise.all(
                    res.results.map(async (pokemon: { url: string }) => {
                        const resDetalhes = await fetch(pokemon.url);
                        return resDetalhes.json();
                    })
                );
                // Salva o resultado no estado (ajuste conforme o formato da sua API, ex: res.results)
                setPokemons(details);

            } catch (erro) {
                console.error("Erro ao buscar dados:", erro);
            } finally {
                 setLoading(false);
            }
        }

        getPokemon();
    }, []); // <-- O array vazio [] impede o loop infinito


    if (loading) return <p>Carregando Pokédex...</p>;
    // for (let pokeCount = 0, pokeCount < pokemons.length, pokeCount++ ) {
    //     const URL_FOR_ID = `${URL_BASE}`
    // }

    console.log(pokemons);
    return (
        <>
            <main>

                <ul>
                    {pokemons?.map((pokemon, index) => (
                        <li key={index}>
                            <img src={pokemon.sprites.front_default} alt="" />
                            <h2>#{pokemon.id}</h2>
                            <h1>{pokemon.name}</h1>
                        </li>
                    ))}
                </ul>

            </main>
        </>
    )
}

export default ListPokedex