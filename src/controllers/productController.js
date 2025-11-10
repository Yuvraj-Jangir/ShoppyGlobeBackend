const Product = require('../models/Product');

exports.getProducts = async(req, res, next) => {
    try {
        const products = await Product.find().lean();
        res.json(products);
    } catch (err) {
        next(err);
    }
};

exports.getProductById = async(req, res, next) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id).lean();
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        next(err);
    }
};

// Optional: CRUD helpers for seeding or admin (not exposed by default)
exports.createProduct = async(data) => {
    const p = new Product(data);
    return p.save();
};