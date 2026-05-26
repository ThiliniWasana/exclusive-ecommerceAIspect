import { createContext, useContext, useState, useEffect } from 'react'
import {
  getWishlist,
  addToWishlistAPI,
  removeFromWishlistAPI
} from '../services/wishlistService'
import { useAuth } from './AuthContext'
import toast from 'react-hot-toast'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([])
  const [loading,  setLoading]  = useState(false)
  const { user } = useAuth()

  // Load wishlist when user logs in
  useEffect(() => {
    if (user) {
      fetchWishlist()
    } else {
      setWishlist([])
    }
  }, [user])

  const fetchWishlist = async () => {
    try {
      setLoading(true)
      const data = await getWishlist()
      setWishlist(data)
    } catch (err) {
      console.error('Failed to fetch wishlist:', err)
    } finally {
      setLoading(false)
    }
  }

  const addToWishlist = async (product) => {
    if (!user) {
      toast.error('Please login to add items to wishlist')
      return
    }
    try {
      await addToWishlistAPI(product.id)
      await fetchWishlist()
    } catch (err) {
      toast.error('Failed to add to wishlist')
    }
  }

  const removeFromWishlist = async (productId) => {
    try {
      await removeFromWishlistAPI(productId)
      await fetchWishlist()
    } catch (err) {
      toast.error('Failed to remove from wishlist')
    }
  }

  const isWishlisted = (productId) => {
    return wishlist.some(item => Number(item.product_id) === Number(productId))
  }

  return (
    <WishlistContext.Provider value={{
      wishlist, loading, addToWishlist, removeFromWishlist, isWishlisted, fetchWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}