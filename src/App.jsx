
import './css/App.css'
import Home from './pages/Home'
import Basket from './components/Basket'
import MiniBasket from './components/MiniBasket'
import { Routes, Route, Link } from 'react-router-dom'

function App() {

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/basket"><MiniBasket /></Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/basket" element={<Basket />} />
      </Routes>

    </>

  )
}

export default App
