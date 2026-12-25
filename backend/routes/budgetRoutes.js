
const express = require('express');
const router = express.Router();
const Budget = require('../models/Budget');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

// GET: Get the logged-in user's budget for a month
router.get('/:month', async (req, res) => {
  try {
    const budget = await Budget.findOne({
      userId: req.user.userId,
      month: req.params.month
    });

    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT: Save or update the logged-in user's budget
router.put('/:month', async (req, res) => {
  try {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        message: 'Budget must be greater than zero'
      });
    }

    const budget = await Budget.findOneAndUpdate(
      {
        userId: req.user.userId,
        month: req.params.month
      },
      {
        $set: {
          amount: amount
        },
        $setOnInsert: {
          userId: req.user.userId,
          month: req.params.month
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
