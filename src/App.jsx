import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import BestSelling from "./sections/BestSelling";
import FlashSales from "./sections/Flashsales";
import NewArrival from "./sections/NewArrival";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Wishlist from './pages/Wishlist'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'

function HomePage() {
  return (
    <>
      <Hero />
      <FlashSales />
      <Categories />
      <BestSelling />
      <NewArrival />
      
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart"     element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
