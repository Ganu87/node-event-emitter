// auditService.js
const eventBus = require("./event");

eventBus.on("user:registered", (user) => {
  console.log(`📝 Audit log: New user registered with ID ${user.id}`);
});
