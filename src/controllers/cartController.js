const { validationResult } = require('express-validator');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

exports.addToCart = async(req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        const userId = req.user.id;
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        if (product.stock < quantity) return res.status(400).json({ message: 'Insufficient stock' });

        const existing = await CartItem.findOne({ user: userId, product: productId });
        if (existing) {
            existing.quantity += quantity;
            await existing.save();
            return res.json({ message: 'Cart updated', item: existing });
        }

        const item = new CartItem({ user: userId, product: productId, quantity });
        await item.save();
        res.status(201).json({ message: 'Added to cart', item });
    } catch (err) {
        next(err);
    }
};

exports.updateCartItem = async(req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        const userId = req.user.id;
        const { id } = req.params; // cart item id
        const { quantity } = req.body;

        const item = await CartItem.findOne({ _id: id, user: userId });
        if (!item) return res.status(404).json({ message: 'Cart item not found' });

        const product = await Product.findById(item.product);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        if (product.stock < quantity) return res.status(400).json({ message: 'Insufficient stock' });

        item.quantity = quantity;
        await item.save();
        res.json({ message: 'Cart item updated', item });
    } catch (err) {
        next(err);
    }
};

exports.removeCartItem = async(req, res, next) => {
    try {
        const userId = req.user.id;
        const { id } = req.params; // cart item id
        const item = await CartItem.findOneAndDelete({ _id: id, user: userId });
        if (!item) return res.status(404).json({ message: 'Cart item not found' });
        res.json({ message: 'Removed from cart' });
    } catch (err) {
        next(err);
    }
};

exports.getCartForUser = async(req, res, next) => {
    try {
        const userId = req.user.id;
        const items = await CartItem.find({ user: userId }).populate('product').lean();
        res.json(items);
    } catch (err) {
        next(err);
    }
};