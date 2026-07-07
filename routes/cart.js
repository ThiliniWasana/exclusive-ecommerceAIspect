const router  = require('express').Router()
const db      = require('../config/db')
const authMid = require('../middleware/auth')

// GET /api/cart — get user cart
router.get('/', authMid, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT 
        c.id,
        c.product_id,
        c.quantity,
        p.name,
        p.price,
        p.old_price  AS oldPrice,
        p.image,
        p.badge
       FROM cart_items c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [req.user.id]
    )
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/cart — add item
router.post('/', authMid, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body

    const [exists] = await db.query(
      'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?',
      [req.user.id, product_id]
    )

    if (exists.length > 0) {
      // Already in cart — increase quantity
      await db.query(
        'UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
        [quantity, req.user.id, product_id]
      )
    } else {
      // New item
      await db.query(
        'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [req.user.id, product_id, quantity]
      )
    }

    res.json({ message: 'Added to cart' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PUT /api/cart/:product_id — update quantity
router.put('/:product_id', authMid, async (req, res) => {
  try {
    const { quantity } = req.body

    if (quantity < 1)
      return res.status(400).json({ message: 'Quantity must be at least 1' })

    await db.query(
      'UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?',
      [quantity, req.user.id, req.params.product_id]
    )

    res.json({ message: 'Cart updated' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE /api/cart/:product_id — remove single item
router.delete('/:product_id', authMid, async (req, res) => {
  try {
    await db.query(
      'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?',
      [req.user.id, req.params.product_id]
    )
    res.json({ message: 'Item removed' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE /api/cart — clear entire cart
router.delete('/', authMid, async (req, res) => {
  try {
    await db.query(
      'DELETE FROM cart_items WHERE user_id = ?',
      [req.user.id]
    )
    res.json({ message: 'Cart cleared' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router