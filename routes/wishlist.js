const router = require('express').Router()
const db = require('../config/db')
const authMid = require('../middleware/auth')

// GET /api/wishlist — get user wishlist
router.get('/', authMid, async(req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT
        w.id,
        w.product_id,
        p.name,
        p.price,
        p.old_price  AS oldPrice,
        p.image,
        p.badge,
        p.rating,
        p.reviews
       FROM wishlist w
       JOIN products p ON w.product_id = p.id
       WHERE w.user_id = ?`, [req.user.id]
        )
        res.json(rows)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// POST /api/wishlist — add item
router.post('/', authMid, async(req, res) => {
    try {
        const { product_id } = req.body

        if (!product_id)
            return res.status(400).json({ message: 'product_id is required' })

        // INSERT IGNORE prevents duplicate error
        await db.query(
            'INSERT IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)', [req.user.id, product_id]
        )

        res.json({ message: 'Added to wishlist' })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// DELETE /api/wishlist/:product_id — remove item
router.delete('/:product_id', authMid, async(req, res) => {
    try {
        await db.query(
            'DELETE FROM wishlist WHERE user_id = ? AND product_id = ?', [req.user.id, req.params.product_id]
        )
        res.json({ message: 'Removed from wishlist' })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

module.exports = router