import { Routes, Route } from "react-router";
import Header from "./components/Header";
import MenuPage from "./pages/MenuPage";
import DetailPage from "./pages/DetailPage";
import CartPage from "./pages/CartPage";
import DonePage from "./pages/DonePage";
import NotFound from "./pages/NotFound";
import { useState } from "react";
function App() {
  const [cart, setCart] = useState([]);
  function addToCart(menu) {
    const found = cart.find((item) => item.id === menu.id);
    if (found) {
      setCart(
        cart.map((item) =>
          item.id === menu.id ? { ...item, count: item.count + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...menu, count: 1 }]);
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);
  function clearCart() {
    setCart([]);
  }
  return (
    <>
      <Header cartCount={cartCount} />
      <main className="content">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/menu/:id" element={<DetailPage onAdd={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} onClear={clearCart} />} />
          <Route path="/done" element={<DonePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
