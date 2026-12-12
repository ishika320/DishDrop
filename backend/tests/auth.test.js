
const request = require("supertest");
const express = require("express");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

// Mock database models
jest.mock("../src/models/user.model", () => ({
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn()
}));

jest.mock("../src/models/foodpartner.model", () => ({
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn()
}));

const userModel = require("../src/models/user.model");
const authRoutes = require("../src/routes/auth.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);

const originalSecret = process.env.JWT_SECRET;

beforeAll(() => {
    process.env.JWT_SECRET = "dishdrop-test-secret-only";
});

beforeEach(() => {
    jest.resetAllMocks();
});

afterAll(() => {
    if (originalSecret === undefined) {
        delete process.env.JWT_SECRET;
    } else {
        process.env.JWT_SECRET = originalSecret;
    }
});

describe("DishDrop Authentication API Tests", () => {

    // Test 1
    test("Reject registration with missing fields", async () => {
        const response = await request(app)
            .post("/api/auth/user/register")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Full name is required");
    });

    // Test 2
    test("Reject registration with invalid email", async () => {
        const response = await request(app)
            .post("/api/auth/user/register")
            .send({
                fullName: "Test User",
                email: "invalid-email",
                password: "Password123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toBe("Please enter a valid email address");
    });

    // Test 3
    test("Reject registration with weak password", async () => {
        const response = await request(app)
            .post("/api/auth/user/register")
            .send({
                fullName: "Test User",
                email: "test@example.com",
                password: "123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toContain("Password must contain at least 8 characters");
    });

    // Test 4
    test("Reject registration with oversized password", async () => {
        const response = await request(app)
            .post("/api/auth/user/register")
            .send({
                fullName: "Test User",
                email: "test@example.com",
                password: "a".repeat(73)
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toContain("must not exceed 72 bytes");
    });

    // Test 5
    test("Reject duplicate user registration", async () => {
        userModel.findOne.mockResolvedValueOnce({
            email: "test@example.com"
        });

        const response = await request(app)
            .post("/api/auth/user/register")
            .send({
                fullName: "Test User",
                email: "test@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("User already exists");
        expect(userModel.create).not.toHaveBeenCalled();
    });

    // Test 6
    test("Reject login with missing credentials", async () => {
        const response = await request(app)
            .post("/api/auth/user/login")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toBe("Valid email and password are required");
    });

    // Test 7
    test("Reject login for nonexistent user", async () => {
        userModel.findOne.mockResolvedValueOnce(null);

        const response = await request(app)
            .post("/api/auth/user/login")
            .send({
                email: "unknown@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toBe("Invalid email or password");
    });

    // Test 8
    test("Reject food partner registration with missing details", async () => {
        const response = await request(app)
            .post("/api/auth/food-partner/register")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toBe("Business name, contact name and address are required");
    });

    // Test 9
    test("Reject food partner registration with invalid phone", async () => {
        const response = await request(app)
            .post("/api/auth/food-partner/register")
            .send({
                name: "Test Restaurant",
                contactName: "Test Owner",
                address: "Test Address",
                email: "partner@example.com",
                password: "Password123",
                phone: "abc"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message)
            .toBe("Please enter a valid phone number");
    });

    // Test 10
    test("Return null account when no token is provided", async () => {
        const response = await request(app)
            .get("/api/auth/me");

        expect(response.statusCode).toBe(200);
        expect(response.body.user).toBeNull();
    });

    // Test 11
    test("Return null account for invalid JWT token", async () => {
        const response = await request(app)
            .get("/api/auth/me")
            .set("Cookie", "token=invalid-token");

        expect(response.statusCode).toBe(200);
        expect(response.body.user).toBeNull();
    });

    // Test 12
    test("Return null account for expired JWT token", async () => {
        const expiredToken = jwt.sign(
            {
                id: "test-user",
                role: "user"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: -10,
                algorithm: "HS256"
            }
        );

        const response = await request(app)
            .get("/api/auth/me")
            .set("Cookie", `token=${expiredToken}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.user).toBeNull();
    });

});
