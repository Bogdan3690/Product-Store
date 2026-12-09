import { NavLink, Route, Routes } from 'react-router'
import './App.css'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Products } from './pages/Products'
import { NotFound } from './pages/NotFound'
import styled from 'styled-components'
import { ProductDetails } from './pages/ProductDetails'

const StyledLink = styled(NavLink)`
  color: grey;
  list-style: none;
  display: block;

  gap: 10px;

  &.active{
    color: red;
  }
`

function App() {

  return (
   <div>
    <nav>
      <StyledLink to="/">Home</StyledLink>
      <StyledLink to="/about">About</StyledLink>
      <StyledLink to="/products">Products</StyledLink>
    </nav>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/about'  element={<About />}/>
      <Route path='/products'  element={<Products />}/>
      <Route path='/products/:productID'  element={<ProductDetails />}/>
      <Route path='*'  element={<NotFound />}/>
    </Routes>
   </div>
  )
}

export default App
