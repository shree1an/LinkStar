import jwt from 'jsonwebtoken';

export function authMiddleware(req, res, next){
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(403).send('Token not found or malformed');
    }

    const token = authHeader.split(' ')[1];
    try {
        const data = jwt.verify(token, process.env.JWT_SECRET);
        req.user = data;
        next();
    } catch (e) {
        res.status(401).send("Invalid or expired token");
    }
}