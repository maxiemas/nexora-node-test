console.log("================================");
console.log("NEXORA HOST TEST BOT");
console.log("================================");
console.log("Status: Running");
console.log("Runtime: Node.js");
console.log("Message: Hello from Nexora!");

setInterval(() => {
  console.log(`[${new Date().toISOString()}] Nexora test bot is alive.`);
}, 30000);
