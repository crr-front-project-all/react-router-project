import { Link } from "react-router";
import { menus } from "../data/menus";

const MenuPage = () => {
  return (
    <>
      <h2 className="page-title">메뉴를 골라 주세요</h2>
      <p className="desc">카드를 누르면 상세 화면으로 이동해요</p>

      <ul className="menu-grid">
        {menus.map((menu) => (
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
  )
}

export default MenuPage