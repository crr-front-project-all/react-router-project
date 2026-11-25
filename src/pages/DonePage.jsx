import { Link, useLocation } from "react-router";

const DonePage = () => {
  const location = useLocation();
  const order = location.state; // { count, total } 또는 null

  // 주소창에 /done을 직접 치고 들어오면 state가 없어요
  if (!order) {
    return (
      <div className="empty">
        <p>주문 정보가 없어요</p>
        <Link to="/" className="btn">처음으로</Link>
      </div>
    );
  }

  return (
    <section className="done">
      <p className="check">✅</p>
      <h2>주문 완료!</h2>
      <p className="number">
        총 <strong>{order.count}</strong>개 · {order.total.toLocaleString()}원
      </p>
      <p className="done-text">
        음료가 준비되면 불러 드릴게요.
        <br />
        잠시만 기다려 주세요.
      </p>
      <Link to="/" className="btn">처음으로</Link>
    </section>
  );
}

export default DonePage