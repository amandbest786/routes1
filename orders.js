const express = require('express');
const router = express.Router();

// Define routes for orders
router.get('/', (req, res) => {
    res.send('Get all orders');
});

router.post('/', (req, res) => {
    res.send('Create a new order');
});

module.exports = router;