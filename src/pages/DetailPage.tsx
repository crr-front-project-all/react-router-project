import { Link, useParams, useNavigate } from "react-router";
import { menus } from "../data/menus";
import { useState } from "react";
import type { Menu } from "../types";

import { useCart } from "../contexts/CartContext";
type DetailPageProps = {
  onAdd: (menu: Menu, count: number) => void; // ✅ ① 받는 값 2개, 돌려주는 값 없음
};

function DetailPage() {
    const { addToCart } = useCart();
  const { id } = useParams(); // "/menu/3" → id는 글자 "3"
  const menu = menus.find((m) => m.id === Number(id));
  const navigate = useNavigate();
    const [count, setCount] = useState(1);


  // 없는 번호로 들어왔을 때 (/menu/99)
  if (!menu) {
    return (
      <div className="empty">
        <p>없는 메뉴예요 😢</p>
        <Link to="/" className="btn">메뉴로 돌아가기</Link>
      </div>
    );
  }
  const handleAdd = () => { // ✅ ④
    if (!menu) return;
    addToCart(menu, count);
    navigate("/cart");
  };
  return (
    <>
      <p className="back">
        <Link to="/">‹ 메뉴로 돌아가기</Link>
      </p>
      <section className="detail">
        <p className="image" style={{ backgroundColor: menu.color }}>
          {menu.emoji}
        </p>
        <div className="info">
          <h2 className="name">{menu.name}</h2>
          <p className="price">{menu.price.toLocaleString()}원</p>
          <p className="text">{menu.desc}</p>
          <div className="qty-row">
            <span>수량</span>
            <div className="qty">
              <button onClick={() => setCount(count - 1)} disabled={count === 1}>−</button>
              <span>{count}</span>
              <button onClick={() => setCount(count + 1)}>+</button>
            </div>
          </div>

          <button className="btn full" onClick={handleAdd}>
            {(menu.price * count).toLocaleString()}원 담기
          </button>
        </div>
      </section>
    </>
  );
}

export default DetailPage;