import api from './api'

export const getCart = async() => {
    const res = await api.get('/cart')
    return res.data
}

export const addToCartAPI = async(product_id, quantity = 1) => {
    const res = await api.post('/cart', { product_id, quantity })
    return res.data
}

export const updateCartAPI = async(product_id, quantity) => {
    const res = await api.put(`/cart/${product_id}`, { quantity })
    return res.data
}

export const removeFromCartAPI = async(product_id) => {
    const res = await api.delete(`/cart/${product_id}`)
    return res.data
}

export const clearCartAPI = async() => {
    const res = await api.delete('/cart')
    return res.data
}