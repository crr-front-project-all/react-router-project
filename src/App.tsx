import { Routes, Route } from "react-router";
import Header from "./components/Header.tsx";
import MenuPage from "./pages/MenuPage.tsx";
import DetailPage from "./pages/DetailPage.tsx";
import CartPage from "./pages/CartPage.tsx";
import DonePage from "./pages/DonePage.tsx";
import NotFound from "./pages/NotFound";
import type { CartItem, Menu } from "./types.ts";
import { useState,useEffect } from "react";
const CART_KEY = "cafe-cart";
function loadCart(): CartItem[] {
  const saved = localStorage.getItem(CART_KEY); // string | null
  if (saved === null) return [];
  return JSON.parse(saved); // JSON.parse는 any라서 반환 타입 CartItem[]로 정해져요
}
function App() {
 
  return (
    <>
      <Header  />
      <main className="content">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/menu/:id" element={<DetailPage />} />
          <Route
            path="/cart"
            element={<CartPage />} />
          <Route path="/done" element={<DonePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
