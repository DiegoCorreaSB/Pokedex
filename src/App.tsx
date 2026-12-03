import './App.css'
import Navigation from './components/header/navigation'
import ListPokedex from './components/listPokedex/listPokedex'

function App() {
  // async function buscarPokemon() {
  //     try {
  //       const data = await fetch(`${URL_BASE}/`)
  //       const res = await data.json()
  //       console.log(res)
  //     } catch (erro) {
  //       console.error('Erro ao buscar dados:', erro)
  //     }
  //   }
  
  //   buscarPokemon()

  return (
    <>
      <Navigation />
      <ListPokedex />
      
    </>
  )
}

export default App
