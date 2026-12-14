import {Link, useLocation ,Navigate} from 'react-router';
import type { OrderInfo } from '../types';
const DonePage = () => {
  const location = useLocation();
  const order = location.state as OrderInfo | null; // { count, total } 또는 null

  if (!order) {
    return <Navigate to="/" replace />; // 주문 정보 없이 들어오면 메뉴로 돌려보내기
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