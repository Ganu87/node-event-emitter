// userService.js
const eventBus = require("./event");

class UserService {
  registerUser(userData) {
    console.log(`✅ User registered: ${userData.name}`);
    
    // Emit event after registration
    eventBus.emit("user:registered", userData);
  }
}

module.exports = new UserService();
