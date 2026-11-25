// Import jsonwebtoken
import jwt from "jsonwebtoken";

// Retrieve the JWT secret
const secret = process.env.JWT_SECRET;

// Middleware to authenticate incoming requests
const authMiddleware = (req, res, next) => {
    // Get the Authorization header
    const authHeader = req.headers.authorization;

    // Check whether the token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication token is required."
        });
    }

    // Extract the token
    const token = authHeader.split(" ")[1];

    try {
        // Verify the token
        const decoded = jwt.verify(token, secret);

        // Attach decoded user information to the request
        req.user = decoded;

        // Continue to the next middleware or route
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

// Export the middleware
export default authMiddleware;