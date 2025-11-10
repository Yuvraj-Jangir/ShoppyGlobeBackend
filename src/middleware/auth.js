const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const authHeader = req.header('Authorization') || '';
        if (!authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'Authorization required' });

        const token = authHeader.split(' ')[1];
        if (!token) return res.status(401).json({ message: 'Token missing' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id, email: decoded.email };
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid/expired token' });
    }
};