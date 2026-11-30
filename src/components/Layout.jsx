import Header from './Header'
import { Outlet } from 'react-router'
const Layout = ({cartCount}) => {
  return (
    <>
    <Header cartCount={cartCount}/>
    <main className='content'>
        <Outlet/>
    </main>
    </>
  )
}

export default Layout