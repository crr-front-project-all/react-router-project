import { Outlet } from "react-router";
import Header from "./Header";

type LayoutProps = {
    cartCount: number;
};

function Layout({ cartCount }: LayoutProps) {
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