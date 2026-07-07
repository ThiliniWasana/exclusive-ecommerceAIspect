const router = require('express').Router()
const db = require('../config/db')

// GET /api/products
router.get('/', async(req, res) => {
    try {
        const { category, sort } = req.query
        let query = 'SELECT * FROM products'
        const params = []

        if (category && category !== 'All' && category !== 'undefined') {
            query += ' WHERE category = ?'
            params.push(category)
        }

        if (sort === 'price-low') query += ' ORDER BY price ASC'
        if (sort === 'price-high') query += ' ORDER BY price DESC'
        if (sort === 'rating') query += ' ORDER BY rating DESC'

        const [rows] = await db.query(query, params)
        res.json(rows)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// GET /api/products/:id — single product with related
router.get('/:id', async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM products WHERE id = ?', [req.params.id]
        )
        if (rows.length === 0)
            return res.status(404).json({ message: 'Product not found' })

        const product = rows[0]

        // Get related products from same category
        const [related] = await db.query(
            'SELECT * FROM products WHERE category = ? AND id != ? LIMIT 4', [product.category, product.id]
        )

        res.json({...product, related })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

module.exports = router