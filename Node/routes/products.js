const express = require('express');
const router = express.Router();

// if you want to import one no need of braces
const getAllProducts = require('../controllers/products');

//to import more then once write in braces {}:
// const { getAllProducts, getallTestingProducts } = require('../controllers/products')

router.route('/').get(getAllProducts);

module.exports = router;