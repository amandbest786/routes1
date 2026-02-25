const express = require('express');
const app = express();
const orderRoutes = require('./orders');
const userRoutes = require('./users');

app.use('/users', userRoutes);

app.use('/orders', orderRoutes);

app.listen(4000, () => {
    console.log('Server is running on port 4000');
})
