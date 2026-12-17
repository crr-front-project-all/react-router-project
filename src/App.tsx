import { Routes, Route } from "react-router";
import Header from "./components/Header.tsx";
import MenuPage from "./pages/MenuPage.tsx";
import DetailPage from "./pages/DetailPage.tsx";
import CartPage from "./pages/CartPage.tsx";
import DonePage from "./pages/DonePage.tsx";
import NotFound from "./pages/NotFound";
import type { CartItem, Menu } from "./types.ts";
import { useState } from "react";
function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  function addToCart(menu: Menu, count: number) {
    const found = cart.find((item) => item.id === menu.id);
    if (found) {
      setCart(
        cart.map((item) =>
          item.id === menu.id ? { ...item, count: item.count + count } : item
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

  // 고도화 1. 장바구니에서 수량 바꾸기: delta는 1 아니면 -1만 받아요
  function changeCount(id: number, delta: 1 | -1) {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, count: item.count + delta } : item))
        .filter((item) => item.count > 0) // 0개가 되면 빼기
    );
  }

  // 고도화 1. 장바구니에서 메뉴 하나 빼기
  function removeFromCart(id: number) {
    setCart(cart.filter((item) => item.id !== id));
  }
  return (
    <>
      <Header cartCount={cartCount} />
      <main className="content">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/menu/:id" element={<DetailPage onAdd={addToCart} />} />
          <Route
            path="/cart"
            element={<CartPage cart={cart}
              onChangeCount={changeCount}
              onRemove={removeFromCart}
              onClear={clearCart} />} />
          <Route path="/done" element={<DonePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
