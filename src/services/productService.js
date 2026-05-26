import api from './api'

export const getProducts = async(category = '', sort = '') => {
    const params = {}
    if (category && category !== 'All') params.category = category
    if (sort && sort !== 'default') params.sort = sort
    const res = await api.get('/products', { params })
    return res.data
}

export const getProductById = async(id) => {
    const res = await api.get(`/products/${id}`)
    return res.data
}