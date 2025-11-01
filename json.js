const Redis = require("ioredis");

const client = new Redis({
  host: "127.0.0.1",
  port: 6379,
});

// Wait for connection
client.on("connect", () => console.log("✅ Connected to Redis"));

// Use JSON commands directly
async function run() {
  await client.call("JSON.SET", "bike", "$", JSON.stringify({ name: "Hyperion" }));
  const result = await client.call("JSON.GET", "bike", "$");
  console.log("🚲 Bike:", result);
}

run().catch(console.error);
