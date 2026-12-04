import './App.css'
import Navigation from './components/header/navigation'
import ListPokedex from './components/cardPokemon/cardPokemon'
import Footer from './components/footer/footer'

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

      <Footer />
      
    </>
  )
}

export default App
