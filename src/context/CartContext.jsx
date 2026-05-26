import { createContext, useContext, useState, useEffect } from "react";
import {
  getCart,
  addToCartAPI,
  updateCartAPI,
  removeFromCartAPI,
  clearCartAPI,
} from "../services/cartService";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Load cart from backend when user logs in
  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      setCart(data);
    } catch (err) {
      console.error("Failed to fetch cart:", err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product) => {
    if (!user) {
      toast.error("Please login to add items to cart");
      return false; // ← return false if not logged in
    }
    try {
      await addToCartAPI(Number(product.id), product.quantity || 1);
      await fetchCart();
      return true; // ← return true on success
    } catch (err) {
      toast.error("Failed to add to cart");
      return false;
    }
  };
  const removeFromCart = async (productId) => {
    try {
      await removeFromCartAPI(productId);
      await fetchCart();
    } catch (err) {
      toast.error("Failed to remove item");
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartAPI(productId, quantity);
      await fetchCart();
    } catch (err) {
      toast.error("Failed to update quantity");
    }
  };

  const clearCart = async () => {
    try {
      await clearCartAPI();
      setCart([]);
    } catch (err) {
      toast.error("Failed to clear cart");
    }
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
