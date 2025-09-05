const products = require('../../products');

function getAllProducts(req, res) {
  let result = [...products];
  const { name, description, minPrice, maxPrice, minStock, maxStock } = req.query;

  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }
  if (description) {
    result = result.filter(p => p.description.toLowerCase().includes(description.toLowerCase()));
  }
  if (minPrice && maxPrice) {
    result = result.filter(p => p.price >= parseFloat(minPrice) && p.price <= parseFloat(maxPrice));
  }
  if (minStock && maxStock) {
    result = result.filter(p => p.stock >= parseInt(minStock) && p.stock <= parseInt(maxStock));
  }

  res.json(result);
}

function getProductById(req, res) {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}

module.exports = {
  getAllProducts,
  getProductById
};
