import React from 'react'
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="empty">
      <p className="empty-icon">🤔</p>
      <p>없는 페이지예요</p>
      <Link to="/" className="btn">메뉴로 가기</Link>
    </div>
  )
}

export default NotFound