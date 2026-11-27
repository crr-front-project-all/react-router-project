import { useState } from "react";
import { Link } from "react-router";
import { menus, categories } from "../data/menus";

function MenuPage() {
  const [category, setCategory] = useState("전체");

  // "전체"면 그대로, 아니면 고른 카테고리만 남기기
  const shownMenus =
    category === "전체" ? menus : menus.filter((menu) => menu.category === category);

  return (
    <>
      <h2 className="page-title">메뉴를 골라 주세요</h2>
      <p className="desc">카드를 누르면 상세 화면으로 이동해요</p>

      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "tab active" : "tab"}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="menu-grid">
        {shownMenus.map((menu) => (
          <li className="menu-card" key={menu.id}>
            <Link to={`/menu/${menu.id}`}>
              <p className="image" style={{ backgroundColor: menu.color }}>
                {menu.emoji}
              </p>
              <h3 className="name">{menu.name}</h3>
              <p className="price">{menu.price.toLocaleString()}원</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default MenuPage;