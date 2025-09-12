'use strict';
const products = require('./products')
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up:(queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Products',products);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Products', null,{});
  }
};
