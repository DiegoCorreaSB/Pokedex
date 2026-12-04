import { useEffect, useState } from "react";
import "./cardPokemon.css";
import translations from "../utils/translations";
import URL_BASE from "../../database/pokedex";

function cardPokemon() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getPokemon() {
      try {
        const data = await fetch(`${URL_BASE}/?limit=7000000`);
        const res = await data.json();

        const details = await Promise.all(
          res.results.map(async (pokemon: { url: string }) => {
            const resDetalhes = await fetch(pokemon.url);
            return resDetalhes.json();
          }),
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

  const capitalize = (texto: string): string => {
    if (!texto) return "";
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  };

  if (loading) return <p className="loading" >Carregando Pokédex...</p>;

  const colors = {
    normal: "#A6A6A0",
    fire: "#F07845",
    water: "#5799E8",
    grass: "#65B96B",
    electric: "#E5BB35",
    ice: "#72CFCF",
    fighting: "#D65353",
    poison: "#A66BC0",
    ground: "#C9A45C",
    flying: "#9290DC",
    psychic: "#D66B9B",
    bug: "#A4B936",
    rock: "#A99A65",
    ghost: "#8066B5",
    dragon: "#7770CF",
    dark: "#665B58",
    steel: "#9BA9BB",
    fairy: "#E99BB8",
  };

  console.log(pokemons);
  return (
    <>
      <main>
        <ul>
          {pokemons?.map((pokemon) => (
            <li
              key={pokemon.id}
              style={{
                backgroundColor:
                  colors[pokemon.types[0].type.name as keyof typeof colors],
              }}
            >
              <span>
                <img src={pokemon.sprites.front_default} alt="" />
              </span>
              <h2 style={{ color: "white", marginTop: "10px"}}>
                #{pokemon.id}
              </h2>
              <h1 style={{fontSize: "28px", color: "#17251A", fontWeight: "bold" }} >{capitalize(pokemon.name)}</h1>
              <p
                style={{
                  marginTop: "5px",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "12px",
                  textShadow: "1px 1px 2px rgba(0, 0, 0, 0.2)"
                }}
              >
                {pokemon.types
                  .map(
                    (type: { type: { name: string } }) =>
                      translations[
                        type.type.name as keyof typeof translations
                      ] || type.type.name,
                  )
                  .join(" - ")}
              </p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export default cardPokemon;
