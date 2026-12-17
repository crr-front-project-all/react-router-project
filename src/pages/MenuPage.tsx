import { Link ,useSearchParams} from "react-router";
import { menus, categories } from "../data/menus";
import type { Tab } from "../types";
function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "전체"; // 주소에 없으면 "전체"
  function selectCategory(c: Tab) {
    if (c === "전체") {
      setSearchParams({}); // 주소를 그냥 "/"로
    } else {
      setSearchParams({ category: c }); // 주소가 "/?category=커피"로
    }
  }
  const showMenus =
    category == '전체' ? menus : menus.filter((m) => m.category == category)

  return (
    <div>
      <h2 className="page-title">메뉴를 골라주세요</h2>
      <p className="desc">
        카드를 누르면 상세 화면으로 이동해요
      </p>
      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "tab active" : "tab"}
            onClick={() => selectCategory(c)}
          >{c}</button>
        ))}
      </div>
      <ul className="menu-grid">
        {showMenus.map((m) => (
          <li key={m.id} className='menu-card'>
            <Link to={`/menu/${m.id}`}>
              <p className="image" style={{ backgroundColor: m.color }}>
                {m.emoji}
              </p>
              <h3 className='name'>{m.name}</h3>
              <p className="price">{m.price.toLocaleString()}원</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuPage;