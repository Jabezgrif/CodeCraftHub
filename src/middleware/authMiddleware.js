const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwtConfig');

exports.verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(403).send('Token is required');
    jwt.verify(token, jwtConfig.secret, (err, decoded) => {
        if (err) return res.status(401).send('Unauthorized');
        req.userId = decoded.id;
        next();
    });
};