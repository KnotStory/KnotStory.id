import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { RequireRole } from './components/Guards'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import CustomStudio from './pages/CustomStudio'
import About from './pages/About'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminLogin from './pages/AdminLogin'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Wishlist from './pages/Wishlist'
import Account from './pages/Account'
import OrderDetail from './pages/OrderDetail'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

const customer = (el) => <RequireRole role="customer">{el}</RequireRole>
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:slug" element={<ProductDetail />} />
        <Route path="custom-studio" element={<CustomStudio />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="checkout" element={customer(<Checkout />)} />
        <Route path="account" element={customer(<Account />)} />
        <Route path="orders/:id" element={customer(<OrderDetail />)} />
        <Route path="admin" element={<RequireRole role="admin"><Admin /></RequireRole>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
