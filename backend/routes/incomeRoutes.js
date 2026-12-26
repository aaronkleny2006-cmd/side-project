const express = require('express');
const router = express.Router();
const Income = require('../models/Income');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

// GET: View only the logged-in user's income
router.get('/', async (req, res) => {
    try {
        const incomes = await Income.find({
            userId: req.user.userId
        }).sort({ date: -1 });

        res.json(incomes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Add income for the logged-in user
router.post('/', async (req, res) => {
    try {
        const income = new Income({
            title: req.body.title,
            amount: req.body.amount,
            category: req.body.category,
            date: req.body.date,
            notes: req.body.notes,
            userId: req.user.userId
        });

        const savedIncome = await income.save();
        res.status(201).json(savedIncome);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT: Update only the logged-in user's income
router.put('/:id', async (req, res) => {
    try {
        const { title, amount, category, date, notes } = req.body;

        const updatedIncome = await Income.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.userId
            },
            { title, amount, category, date, notes },
            { new: true, runValidators: true }
        );

        if (!updatedIncome) {
            return res.status(404).json({ message: 'Income not found' });
        }

        res.json(updatedIncome);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE: Delete only the logged-in user's income
router.delete('/:id', async (req, res) => {
    try {
        const deletedIncome = await Income.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!deletedIncome) {
            return res.status(404).json({ message: 'Income not found' });
        }

        res.json({ message: 'Income deleted successfully' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;