import { Navigate, Route, Routes } from 'react-router'
import './App.css'

import { Home } from './pages/Home'
import { About } from './pages/About'
import { Products } from './pages/Products'
import { NotFound } from './pages/NotFound'
import { ProductDetails } from './pages/ProductDetails'
import { Team } from "./components/Team"
import { Reviews } from "./components/Reviews"
import { Mission } from "./components/Mission"
import { SharedLayout } from './components/SharedLayout'

function App() {

  return (

    <Routes>
      <Route path='/' element={<SharedLayout />}>
      <Route index  element={<Home />}/>

      <Route path='/about'  element={<About />}>
        <Route path='mission'  element={<Mission />}/>
        <Route path='team'  element={<Team />}/>
        <Route path='reviews'  element={<Reviews />}/>
      </Route>

      <Route path='/products'  element={<Products />}/>
      <Route path='/products/:productID'  element={<ProductDetails />}/>
      <Route path='*'  element={<NotFound />}/>
      {/* <Route path='*'  element={<Navigate to="/" />}/> */}
      
      </Route>
    </Routes>
  )
}

export default App
