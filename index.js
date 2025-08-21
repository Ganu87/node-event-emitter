// index.js
const userService = require("./userService");
require("./emailService");  // register event listener
require("./auditService");  // register event listener

// Simulate new user registration
userService.registerUser({ id: 1, name: "Alice", email: "alice@example.com" });
