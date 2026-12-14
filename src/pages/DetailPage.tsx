import {useState}from 'react'
import { useParams,Link ,useNavigate} from 'react-router'
import { menus } from "../data/menus";
import type { Menu } from '../types';

type DetailPageProps={
  onAdd:(menu:Menu,count:number)=>void
}
const DetailPage = ({onAdd}:DetailPageProps) => {
  const navigate=useNavigate()
  const { id } = useParams(); // "/menu/3" → id는 글자 "3"
  const menu = menus.find((m) => m.id === Number(id));
  // 없는 번호로 들어왔을 때 (/menu/99)
  const [count, setCount] = useState(1); // 담을 수량 (if (!menu)보다 위에!)
  function handleAdd() {
    if(!menu) return;
    onAdd(menu, count);  // 1. App의 cart에 고른 수량만큼 담고
    navigate("/cart");   // 2. 장바구니 화면으로 이동
  }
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
   
        </div>
        {/* 수량 고르기: −는 1에서 멈춰요 */}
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
      </section>
    </>
  )
}

export default DetailPage