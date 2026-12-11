const foodPartnerModel = require("../models/foodpartner.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    if (decoded.role !== "partner") {
        return res.status(403).json({
            message: "Food partner access required"
        });
    }

    try {
        const foodPartner = await foodPartnerModel
            .findById(decoded.id)
            .select("-password");

        if (!foodPartner) {
            return res.status(403).json({
                message: "Food partner account not found"
            });
        }

        req.foodPartner = foodPartner;

        next();

    } catch (err) {
        return next(err);
    }
}

async function authUserMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    if (decoded.role !== "user") {
        return res.status(403).json({
            message: "User access required"
        });
    }

    try {
        const user = await userModel
            .findById(decoded.id)
            .select("-password");

        if (!user) {
            return res.status(403).json({
                message: "User account not found"
            });
        }

        req.user = user;

        next();

    } catch (err) {
        return next(err);
    }
}

module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
};