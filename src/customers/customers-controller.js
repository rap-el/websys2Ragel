const customers = require('../../customers');

// Helper to calculate age
function calculateAge(birthday) {
  const birthDate = new Date(birthday);
  const ageDiff = Date.now() - birthDate.getTime();
  return Math.floor(ageDiff / (1000 * 60 * 60 * 24 * 365.25));
}

function getAllCustomers(req, res) {
  let result = [...customers];
  const { gender, minAge, maxAge, startDate, endDate } = req.query;

  if (gender) {
    result = result.filter(c => c.gender.toLowerCase() === gender.toLowerCase());
  }

  if (minAge && maxAge) {
    result = result.filter(c => {
      const age = calculateAge(c.birthday);
      return age >= parseInt(minAge) && age <= parseInt(maxAge);
    });
  }

  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    result = result.filter(c => {
      const created = new Date(c.createdAt);
      return created >= start && created <= end;
    });
  }

  res.json(result);
}

function getCustomerById(req, res) {
  const id = parseInt(req.params.id);
  const customer = customers.find(c => c.id === id);
  if (!customer) return res.status(404).json({ message: "Customer not found" });
  res.json(customer);
}

module.exports = {
  getAllCustomers,
  getCustomerById
};
