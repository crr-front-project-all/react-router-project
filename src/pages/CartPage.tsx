import { Link ,useNavigate} from "react-router";
import type { CartItem } from "../types";
import {useCart} from '../contexts/CartContext'
type CartPageProps = {
  cart: CartItem[];
  onChangeCount: (id: number, delta: 1 | -1) => void; // ✅ 고도화 1
  onRemove: (id: number) => void; // ✅ 고도화 1
  onClear: () => void;
};

function CartPage(){
  const { cart, changeCount, removeFromCart, clearCart } = useCart();
  const navigate =useNavigate()
  if (cart.length === 0) {
    return (
      <div className="empty">
        <p className="empty-icon">🛒</p>
        <p>장바구니가 비어 있어요</p>
        <Link to="/" className="btn">메뉴 보러 가기</Link>
      </div>
    );
  }

  const totalCount = cart.reduce((sum, item) => sum + item.count, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.count, 0);
  function handleOrder() {
    navigate("/done", { state: { count: totalCount, total: totalPrice } });
    clearCart();
  }
  return (
    <>
      <h2 className="page-title">장바구니</h2>
      <p className="desc">담은 메뉴를 확인하고 주문하세요</p>

      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li className="cart-item" key={item.id}>
              <p className="thumb" style={{ backgroundColor: item.color }}>{item.emoji}</p>
              <div className="info">
                <h3 className="name">{item.name}</h3>
                <p className="option">{item.price.toLocaleString()}원 </p>
                <div className="qty small">
                  <button onClick={() => changeCount(item.id, -1)}>−</button>
                  <span>{item.count}</span>
                  <button onClick={() => changeCount(item.id, 1)}>+</button>
                </div>
              </div>
              <p className="item-price">{(item.price * item.count).toLocaleString()}원</p>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="빼기">
                ✕
              </button>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h3>주문 요약</h3>
          <p className="row"><span>총 수량</span><span>{totalCount}개</span></p>
          <p className="row sum"><span>합계</span><strong>{totalPrice.toLocaleString()}원</strong></p>
          <button className="btn full" onClick={handleOrder}>주문하기</button>
          <Link to="/" className="more">+ 메뉴 더 담기</Link>
        </aside>
      </div>
    </>
  );
}

export default CartPage;