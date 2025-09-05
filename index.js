const express = require('express');
const app = express();

const productRoutes = require('./src/products/products-routes');
const customerRoutes = require('./src/customers/customers-routes');
const orderRoutes = require('./src/orders/orders-routes');

app.use(express.json());

app.use('/products', productRoutes);
app.use('/customers', customerRoutes);
app.use('/orders', orderRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
