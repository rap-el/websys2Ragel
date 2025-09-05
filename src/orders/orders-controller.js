const orders = require('../../orders');

function getAllOrders(req, res) {
  let result = [...orders];
  const { status, minAmount, maxAmount } = req.query;

  if (status) {
    result = result.filter(o => o.status.toLowerCase() === status.toLowerCase());
  }

  if (minAmount && maxAmount) {
    result = result.filter(o => o.totalAmount >= parseFloat(minAmount) && o.totalAmount <= parseFloat(maxAmount));
  }

  res.json(result);
}

function getOrderById(req, res) {
  const id = parseInt(req.params.id);
  const order = orders.find(o => o.id === id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
}

module.exports = {
  getAllOrders,
  getOrderById
};
