const router = require('express').Router()
const db = require('../config/db')

// GET /api/categories — get all main categories with subcategories
router.get('/', async(req, res) => {
    try {
        // Get all main categories
        const [main] = await db.query(
            'SELECT * FROM categories WHERE parent_id IS NULL ORDER BY id'
        )

        // Get all subcategories
        const [subs] = await db.query(
            'SELECT * FROM categories WHERE parent_id IS NOT NULL ORDER BY id'
        )

        // Attach subcategories to their parent
        const result = main.map(cat => ({
            ...cat,
            subcategories: subs.filter(sub => sub.parent_id === cat.id)
        }))

        res.json(result)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// GET /api/categories/:id — get single category
router.get('/:id', async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM categories WHERE id = ?', [req.params.id]
        )
        if (rows.length === 0)
            return res.status(404).json({ message: 'Category not found' })

        const [subs] = await db.query(
            'SELECT * FROM categories WHERE parent_id = ?', [req.params.id]
        )

        res.json({...rows[0], subcategories: subs })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

module.exports = router