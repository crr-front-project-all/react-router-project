import { Link ,useNavigate} from 'react-router'
import type { CartItem } from '../types'

type CartPageProps = {
  cart: CartItem[]; // ✅ ①
  onClear: () => void; // ✅ ② 받는 값 없음, 돌려주는 값 없음
};


const CartPage = ({ cart, onClear }:CartPageProps) => {
  const navigate=useNavigate()
  const totalCount = cart.reduce((sum, item) => sum + item.count, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.count, 0);

  function handleOrder() {
    navigate("/done", { state: { count: totalCount, total: totalPrice } });
    onClear();
  }
  if (cart.length === 0) {
    return (
      <div className="empty">
        <p className="empty-icon">🛒</p>
        <p>장바구니가 비어 있어요</p>
        <Link to="/" className="btn">메뉴 보러 가기</Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">장바구니</h2>
      <p className="desc">담은 메뉴를 확인하고 주문하세요</p>

      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li className="cart-item" key={item.id}>
              <p className="thumb" style={{ backgroundColor: item.color }}>{item.emoji}</p>
              <div className="info">
                <h3 className="name">{item.name}</h3>
                <p className="option">{item.price.toLocaleString()}원 × {item.count}개</p>
              </div>
              <p className="item-price">{(item.price * item.count).toLocaleString()}원</p>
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
    </div>
  )
}

export default CartPage