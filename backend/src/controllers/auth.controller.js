const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Authentication configuration
const SESSION_DURATION = 24 * 60 * 60 * 1000;

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
};

// Generate JWT and set authentication cookie
function setAuthCookie(res, accountId, role) {
    const token = jwt.sign(
        {
            id: accountId,
            role: role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "24h",
            algorithm: "HS256"
        }
    );

    res.cookie("token", token, {
        ...cookieOptions,
        maxAge: SESSION_DURATION
    });
}

// Validation helpers
function isValidEmail(email) {
    return typeof email === "string" &&
        email.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password) {
    return typeof password === "string" &&
        password.trim().length > 0 &&
        password.length >= 8 &&
        Buffer.byteLength(password, "utf8") <= 72;
}

function isValidText(value) {
    return typeof value === "string" &&
        value.trim().length > 0;
}

function isValidPhone(phone) {
    return typeof phone === "string" &&
        /^\+?[\d\s()-]{7,20}$/.test(phone) &&
        phone.replace(/\D/g, "").length >= 7 &&
        phone.replace(/\D/g, "").length <= 15;
}

// Authentication error handling
function handleAuthError(err, res) {
    if (err.code === 11000) {
        return res.status(409).json({
            message: "An account with this email already exists"
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Invalid registration details"
        });
    }

    console.error("Authentication error:", err.name);

    return res.status(500).json({
        message: "Something went wrong. Please try again."
    });
}

// Register regular user
async function registerUser(req, res) {
    try {
        const { fullName, email, password } = req.body || {};

        if (!isValidText(fullName)) {
            return res.status(400).json({
                message: "Full name is required"
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        if (!isValidPassword(password)) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters and must not exceed 72 bytes"
            });
        }

        const isUserAlreadyExists = await userModel.findOne({
            email
        });

        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            fullName: fullName.trim(),
            email,
            password: hashedPassword
        });

        setAuthCookie(res, user._id, "user");

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        });

    } catch (err) {
        return handleAuthError(err, res);
    }
}

// Login regular user
async function loginUser(req, res) {
    try {
        const { email, password } = req.body || {};

        if (!isValidEmail(email) || !isValidText(password)) {
            return res.status(400).json({
                message: "Valid email and password are required"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user || !user.password) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        setAuthCookie(res, user._id, "user");

        return res.status(200).json({
            message: "User logged in successfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        });

    } catch (err) {
        return handleAuthError(err, res);
    }
}

// Logout regular user
function logoutUser(req, res) {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        message: "User logged out successfully"
    });
}

// Register food partner
async function registerFoodPartner(req, res) {
    try {
        const {
            name,
            email,
            password,
            phone,
            address,
            contactName
        } = req.body || {};

        if (
            !isValidText(name) ||
            !isValidText(contactName) ||
            !isValidText(address)
        ) {
            return res.status(400).json({
                message: "Business name, contact name and address are required"
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        if (!isValidPhone(phone)) {
            return res.status(400).json({
                message: "Please enter a valid phone number"
            });
        }

        if (!isValidPassword(password)) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters and must not exceed 72 bytes"
            });
        }

        const isAccountAlreadyExists =
            await foodPartnerModel.findOne({ email });

        if (isAccountAlreadyExists) {
            return res.status(400).json({
                message: "Food partner account already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const foodPartner = await foodPartnerModel.create({
            name: name.trim(),
            email,
            password: hashedPassword,
            phone: phone.trim(),
            address: address.trim(),
            contactName: contactName.trim()
        });

        setAuthCookie(res, foodPartner._id, "partner");

        return res.status(201).json({
            message: "Food partner registered successfully",
            foodPartner: {
                _id: foodPartner._id,
                email: foodPartner.email,
                name: foodPartner.name,
                address: foodPartner.address,
                phone: foodPartner.phone,
                contactName: foodPartner.contactName
            }
        });

    } catch (err) {
        return handleAuthError(err, res);
    }
}

// Login food partner
async function loginFoodPartner(req, res) {
    try {
        const { email, password } = req.body || {};

        if (!isValidEmail(email) || !isValidText(password)) {
            return res.status(400).json({
                message: "Valid email and password are required"
            });
        }

        const foodPartner =
            await foodPartnerModel.findOne({ email });

        if (!foodPartner || !foodPartner.password) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            foodPartner.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        setAuthCookie(res, foodPartner._id, "partner");

        return res.status(200).json({
            message: "Food partner logged in successfully",
            foodPartner: {
                _id: foodPartner._id,
                email: foodPartner.email,
                name: foodPartner.name
            }
        });

    } catch (err) {
        return handleAuthError(err, res);
    }
}

// Logout food partner
function logoutFoodPartner(req, res) {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        message: "Food partner logged out successfully"
    });
}

// Retrieve currently authenticated account
async function getMe(req, res) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(200).json({ user: null });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (err) {
        return res.status(200).json({ user: null });
    }

    try {
        if (decoded.role === "user") {
            const user = await userModel
                .findById(decoded.id)
                .select("-password");

            if (user) {
                return res.status(200).json({
                    user: {
                        role: "user",
                        data: user
                    }
                });
            }
        }

        if (decoded.role === "partner") {
            const partner = await foodPartnerModel
                .findById(decoded.id)
                .select("-password");

            if (partner) {
                return res.status(200).json({
                    user: {
                        role: "partner",
                        data: partner
                    }
                });
            }
        }

        return res.status(200).json({ user: null });

    } catch (err) {
        return handleAuthError(err, res);
    }
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner,
    getMe
};