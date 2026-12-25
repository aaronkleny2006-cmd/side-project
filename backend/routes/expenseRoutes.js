
const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

// GET: View only the logged-in user's expenses
router.get('/', async (req, res) => {
    try {
        const expenses = await Expense.find({
            userId: req.user.userId
        }).sort({ date: -1 });

        res.json(expenses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Add an expense for the logged-in user
router.post('/', async (req, res) => {
    try {
        const expense = new Expense({
            title: req.body.title,
            amount: req.body.amount,
            category: req.body.category,
            date: req.body.date,
            userId: req.user.userId
        });

        const savedExpense = await expense.save();
        res.status(201).json(savedExpense);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT: Update only the logged-in user's expense
router.put('/:id', async (req, res) => {
    try {
        const updatedExpense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.userId
            },
            {
                title: req.body.title,
                amount: req.body.amount,
                category: req.body.category,
                date: req.body.date
            },
            { new: true, runValidators: true }
        );

        if (!updatedExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        res.json(updatedExpense);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE: Delete only the logged-in user's expense
router.delete('/:id', async (req, res) => {
    try {
        const deletedExpense = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!deletedExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        res.json({ message: 'Expense deleted successfully' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
