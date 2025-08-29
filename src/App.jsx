import react from 'react'
import './App.css'
import Header from './componets/Header'
import Slider from './componets/Slider'
import ProductionHouse from './componets/ProductionHouse'
import GenreMovieList from './componets/GenreMovieList'
function App() {

  return (
    <div>
     <Header/>
    
     <Slider/>

     <ProductionHouse/>

     <GenreMovieList/>
    </div>
  )
}

export default App
