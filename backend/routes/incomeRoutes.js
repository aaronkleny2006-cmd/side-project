
const express = require('express');
const router = express.Router();
const Income = require('../models/Income');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

// GET: View all income
router.get('/', async (req, res) => {
    try {
        const incomes = await Income.find().sort({ date: -1 });
        res.json(incomes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Add income
router.post('/', async (req, res) => {
    try {
        const income = new Income(req.body);
        const savedIncome = await income.save();
        res.status(201).json(savedIncome);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT: Update income
router.put('/:id', async (req, res) => {
    try {
        const updatedIncome = await Income.findByIdAndUpdate(
            req.params.id,
            req.body,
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

// DELETE: Delete income
router.delete('/:id', async (req, res) => {
    try {
        const deletedIncome = await Income.findByIdAndDelete(req.params.id);

        if (!deletedIncome) {
            return res.status(404).json({ message: 'Income not found' });
        }

        res.json({ message: 'Income deleted successfully' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
