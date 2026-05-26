import api from './api'

export const getWishlist = async() => {
    const res = await api.get('/wishlist')
    return res.data
}

export const addToWishlistAPI = async(product_id) => {
    const res = await api.post('/wishlist', { product_id })
    return res.data
}

export const removeFromWishlistAPI = async(product_id) => {
    const res = await api.delete(`/wishlist/${product_id}`)
    return res.data
}