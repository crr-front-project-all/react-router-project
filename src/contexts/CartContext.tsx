import {createContext, useContext,useEffect,useState} from 'react'
import type { ReactNode } from 'react'
import type { CartItem,Menu } from '../types'
// Context가 나눠 줄 값의 모양 ✅ ①
type CartContextValue = {
    cart: CartItem[];
    cartCount: number;
    addToCart: (menu: Menu, count: number) => void;
    changeCount: (id: number, delta: 1 | -1) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
};


const CartContext = createContext<CartContextValue | null>(null)
const CART_KEY = "cafe-cart";

function loadCart(): CartItem[] {
    const saved = localStorage.getItem(CART_KEY);
    if (saved === null) return [];
    return JSON.parse(saved);
}


// children: 태그 사이에 들어오는 JSX 전부 (ReactNode) ✅ ③
type CartProviderProps = {
    children: ReactNode;
};


export function CartProvider({children}:CartProviderProps){
  const [cart, setCart] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);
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
  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);

  return(
    <CartContext.Provider
    value={{cart, cartCount,addToCart,changeCount,removeFromCart,clearCart}}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const value = useContext(CartContext);
  if (value === null) {
    throw new Error("useCart는 <CartProvider> 안에서만 쓸 수 있어요");
  }
  return value;
}





