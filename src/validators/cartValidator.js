const { body, param } = require('express-validator');

exports.addToCartValidator = [
    body('productId')
    .isMongoId()
    .withMessage('productId must be a valid MongoDB ID'),
    body('quantity')
    .isInt({ min: 1 })
    .withMessage('quantity must be at least 1'),
];

exports.updateCartValidator = [
    param('id')
    .isMongoId()
    .withMessage('Cart item ID must be valid'),
    body('quantity')
    .isInt({ min: 1 })
    .withMessage('quantity must be at least 1'),
];

exports.deleteCartValidator = [
    param('id')
    .isMongoId()
    .withMessage('Cart item ID must be valid'),
];