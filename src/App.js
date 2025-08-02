
import { Navbar } from './components/Navbar/Navbar'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { Shop } from './Pages/Shop';
import { Product } from './Pages/Product';
import { ShopCategory } from './Pages/ShopCategory';
import { Cart } from './Pages/Cart';
import { LoginSignup } from './Pages/LoginSignup';
import { Footer } from './components/Footer/Footer';
import bannermen from './assets/bannermen.jpg'
import bannerwomen from './assets/bannerwomen.jpg'
import banner_kid from './assets/banner_kid.jpg'



const App = () => {
  return (
    <HashRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<ShopCategory banner={bannermen} category="men" />} />
          <Route path='/womens' element={<ShopCategory banner={bannerwomen} category="women" />} />
          <Route path='/kids' element={<ShopCategory banner={banner_kid} category="kids" />} />
          <Route path="/Product" element={<Product />}>
            <Route path=':ProductId' element={<Product />} />
          </Route>
          <Route path='cart' element={<Cart />} />
          <Route path='login' element={<LoginSignup />} />
        </Routes>
          <Footer />
    </HashRouter>
  )
}

export default App
