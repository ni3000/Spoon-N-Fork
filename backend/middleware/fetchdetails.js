var jwt = require('jsonwebtoken');
const jwtSecret = process.env.JWT_SECRET
const fetch = (req, res, next) => {
    // get the user from the jwt token and add id to req object
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ error: "Invalid Auth Token" })
    }
    if (!jwtSecret) {
        return res.status(500).send({ error: "Server configuration error" })
    }
    try {
        const data = jwt.verify(token, jwtSecret);
        req.user = data.user
        return next();

    } catch (error) {
        return res.status(401).send({ error: "Invalid Auth Token" })
    }

}
module.exports = fetch;