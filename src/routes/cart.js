const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const cartController = require('../controllers/cartController');
const { addToCartValidator, updateCartValidator, deleteCartValidator } = require('../validators/cartValidator');

// Protect all cart routes
router.use(auth);

router.get('/', cartController.getCartForUser);
router.post('/', addToCartValidator, cartController.addToCart);
router.put('/:id', updateCartValidator, cartController.updateCartItem);
router.delete('/:id', deleteCartValidator, cartController.removeCartItem);

module.exports = router;