// emailService.js
const eventBus = require("./event");

eventBus.on("user:registered", (user) => {
  console.log(`📧 Sending welcome email to ${user.email}`);
});
