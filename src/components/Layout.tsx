import { Outlet } from "react-router";
import Header from "./Header";
import { useCart } from "../contexts/CartContext";

function Layout() {
    const { cartCount } = useCart(); // props 대신 Context에서 꺼내기
    return (
        <>
            <Header cartCount={cartCount} />
            <main className="content">
                <Outlet />
            </main>
        </>
    );
}

export default Layout;