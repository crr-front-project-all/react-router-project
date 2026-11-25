import { Link, useParams } from "react-router";
import { menus } from "../data/menus";

const DetailPage = ({onAdd}) => {
  const { id } = useParams(); // "/menu/3" → id는 글자 "3"
  const menu = menus.find((m) => m.id === Number(id));
  function handleAdd() {
    onAdd(menu);         // 1. App의 cart에 담고
    navigate("/cart");   // 2. 장바구니 화면으로 이동
  }
  // 없는 번호로 들어왔을 때 (/menu/99)
  if (!menu) {
    return (
      <div className="empty">
        <p>없는 메뉴예요 😢</p>
        <Link to="/" className="btn">메뉴로 돌아가기</Link>
      </div>
    );
  }
  return (
    <>
      <p className="back">
        <Link to="/" onClick={() => navigate(-1)}>‹ 메뉴로 돌아가기</Link>
      </p>
      <section className="detail">
        <p className="image" style={{ backgroundColor: menu.color }}>
          {menu.emoji}
        </p>
        <div className="info">
          <h2 className="name">{menu.name}</h2>
          <p className="price">{menu.price.toLocaleString()}원</p>
          <p className="text">{menu.desc}</p>
          <button className="btn full" onClick={handleAdd}>장바구니 담기</button>
        </div>
      </section>
    </>
  )
}

export default DetailPage