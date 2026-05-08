import { FavouriteProvider } from '../context/FavouriteContext';
import { SearchProvider } from '../context/SearchContext';
import { Header } from '../components/Header/Header';
import NavBar from '../components/NavBar/NavBar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <SearchProvider>
      <FavouriteProvider>
        <main>
          <div className='pattern' />
          <div className='wrapper'>
            <Header/>
            <NavBar/>
            <Outlet/>
          </div>
        </main>
      </FavouriteProvider>
    </SearchProvider>
  )
}

export default Layout