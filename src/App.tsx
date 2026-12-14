
import './App.scss'
import { Routes, Route ,Navigate} from 'react-router'
import MenuPage from './pages/MenuPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import { useState } from 'react'
import Layout from './components/Layout'
import type { CartItem,Menu } from './types'
function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  function addToCart(menu:Menu, count:number) {
    const found = cart.find((item) => item.id === menu.id);
    if (found) {
      setCart(
        cart.map((item) =>
          item.id === menu.id ? { ...item, count: item.count + count } : item
        )
      );
    } else {
      setCart([...cart, { ...menu, count: count }]);
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);
  function clearCart() {
    setCart([]);
  }
  return (
    <>
      <Routes>

        <Route element={<Layout cartCount={cartCount} />}>
          <Route path='/' element={<MenuPage />} />
          <Route path='/menu/:id' element={<DetailPage onAdd={addToCart} />} />
          <Route path='/cart' element={<CartPage cart={cart} onClear={clearCart} />} />
          <Route path='/done' element={<DonePage />} />
          <Route path='*' element={<NotFound />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
