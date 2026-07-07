const router = require('express').Router()
const db = require('../config/db')
const authMid = require('../middleware/auth')

// POST /api/orders — place a new order
router.post('/', authMid, async(req, res) => {
    try {
        const { items, total, address, payment_method } = req.body

        if (!items || items.length === 0)
            return res.status(400).json({ message: 'No items in order' })

        const [result] = await db.query(
            'INSERT INTO orders (user_id, total, address, payment_method, status) VALUES (?, ?, ?, ?, ?)', [req.user.id, total, JSON.stringify(address), payment_method, 'pending']
        )

        const orderId = result.insertId

        for (const item of items) {
            await db.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)', [orderId, item.id, item.quantity, item.price]
            )
        }

        // Clear cart after order placed
        await db.query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id])

        res.status(201).json({ message: 'Order placed successfully', orderId })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// GET /api/orders — get user's orders
router.get('/', authMid, async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]
        )
        res.json(rows)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// GET /api/orders/:id — get single order details
router.get('/:id', authMid, async(req, res) => {
    try {
        const [order] = await db.query(
            'SELECT * FROM orders WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]
        )

        if (order.length === 0)
            return res.status(404).json({ message: 'Order not found' })

        const [items] = await db.query(
            `SELECT oi.*, p.name, p.image
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`, [req.params.id]
        )

        res.json({...order[0], items })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

module.exports = router