# 🚀 Redis — Local Setup, Commands, and Node.js Integration

Redis is an **in-memory data structure store**, commonly used as a **cache**, **message broker**, or **database**.  
This guide covers setting up Redis using Docker, working with Redis CLI, and integrating Redis with Node.js using **ioredis**.

---

## 🧩 What is Redis?
Redis allows you to store and access data very quickly in memory. It supports different data types like:
- **Strings**
- **Lists**
- **Hashes**
- **Sets**
- **Sorted Sets**
- **JSON**
- **Streams** and more

Reference: [Redis Data Types Documentation](https://redis.io/docs/latest/develop/data-types/)

---

## 🐳 Install Redis Using Docker

Run the following command to start Redis Stack (includes RedisInsight GUI):

```bash
docker run -d --name redis-stack -p 6379:6379 -p 8001:8001 redis/redis-stack:latest
```

### Access RedisInsight (GUI)
Visit [http://localhost:8001/](http://localhost:8001/) to open RedisInsight GUI.  
> ⚠️ Use this only for local development. On production servers, GUI is not needed.

---

## 🧰 Common Docker Commands

List running containers:
```bash
docker ps
```

Enter into the Redis container (You will get <CONTAINER_ID> from docker ps command):
```bash
docker exec -it <CONTAINER_ID> bash
```
Example:
```bash
docker exec -it fbc0c8881f93 bash
```

Check if Redis is running:
```bash
redis-cli ping
```
✅ If you see `PONG`, Redis is working fine.

Enter into the Redis CLI using following command:
```bash
redis-cli
```

---

## 💾 Basic Redis Commands

### Set a String to redis cache
```bash
set name Govind
```

### Get a String from redis cache
```bash
get name
```

### Use Key Patterns to set the key(Variables)
```bash
set user:1 Govind
set user:2 Paresh
```

### Use Key Patterns to get the values
```bash
get user:1
get user:2
```

### Set Key If Not Exists
```bash
set user:1 Govind nx
```

### Set Multiple Values
```bash
mset user:3 govind user:4 chandrakant user:5 garge
```

### Get Multiple Values
```bash
mget user:3 user:4 user:5
```

Output:
```
1) "govind"
2) "chandrakant"
2) "garge"
```

---

## 🔢 Increment Values
```bash

set count 0

incr count

incr count

get count

```

## 🔢 Decrement Values
```bash
set count 0

decr count

decr count

get count
```

## 🔢 Increment the value by given number
```bash
set count 0

incrby count 100

get count
```

## 🔢 Decrement the value by given number
```bash
set count 0

decrby count 50

get count
```

---

## 🧱 Working with JSON Data

## 🔢 Set JSON
```bash
JSON.SET newbike $ '["Deimos", {"crashes": 0}, null]'
```
## 🔢 get JSON
```bash
JSON.GET newbike $
```

Output:
```
"[[\"Deimos\",{\"crashes\":0},null]]"
```

---

## 📡 Pub/Sub in Redis (In pub/sub one event can publish and other can subscribe)

### Subscribe
Open one terminal and execute following command:
```bash
SUBSCRIBE notifications
```

### Publish
Open another terminal and execute following command:
```bash
PUBLISH notifications "hello"
```

---

## 💻 Integrate Redis with Node.js

### 1. Create a New Project
```bash
npm init -y
```

### 2. Install ioredis
```bash
npm i ioredis
```

---

## 📁 Project Structure

```
redis-demo/
├── client.js
├── string.js
└── package.json
```

---

## 🧠 Node.js Redis Code

### **client.js**
Create a Redis instance.
```js
const { Redis } = require('ioredis');
const client = new Redis();
module.exports = client;
```

### **string.js**
Basic example with string caching.
```js
const client = require('./client');

async function init() {
  // Cache the data
  await client.set('user:10', "Govind Garge");
  // Set expiry (10 seconds)
  await client.expire("user:10", 10);
  // Get cached data
  const result = await client.get('user:10');
  console.log("Result ->", result);
}

init();
```

---

## 🧮 Working with Lists (Arrays)

Redis calls arrays as **lists**.  
Commands:
- `lpush` → Add from left
- `rpush` → Add from right
- `lpop` → Remove from left
- `rpop` → Remove from right
- `llen` → Get list length
- `ltrim` → Trim list
- `lmove` → Move item between lists

Example:
```js
const res1 = await client.lpush('bikes:repairs', 'bike:1');
console.log(res1);  // 1

const res2 = await client.lpush('bikes:repairs', 'bike:2');
console.log(res2);  // 2

const res3 = await client.rpop('bikes:repairs');
console.log(res3);  // bike:1

const res12 = await client.lmove('bikes:repairs', 'bikes:finished', 'LEFT', 'LEFT');
console.log(res12);  // bike:2

const res19 = await client.rpush('bikes:repairs', ['bike:1', 'bike:2', 'bike:3']);
console.log(res19);  // 3

const res28 = await client.ltrim('bikes:repairs', 0, 2);
console.log(res28);  // OK
```

📖 Reference: [Redis List Commands](https://redis.io/docs/latest/develop/data-types/lists/)

---

## 🧩 Working with JSON in Node.js

```js
await client.call("JSON.SET", "bike", "$", JSON.stringify({ name: "Hyperion" }));
const json_result = await client.call("JSON.GET", "bike", "$");
console.log("🚲 Bike:", json_result);
```

---

## 🌐 Example: Cache API Response in Redis

```js
const express = require("express");
const axios = require("axios").default;
const client = require('./client');

const app = express();

app.get("/", async (req, res) => {
  const cachedData = await client.get('todos');
  if (cachedData) return res.json(JSON.parse(cachedData));

  const { data } = await axios.get("https://jsonplaceholder.typicode.com/todos");
  await client.set('todos', JSON.stringify(data));
  await client.expire('todos', 30); // cache expires in 30s
  return res.json(data);
});

app.listen(9000, () => console.log("Server running on port 9000"));
```

---

## ✅ Summary

You have learned:
- Setting up Redis using Docker
- Common Redis commands (String, JSON, List, Pub/Sub)
- Integrating Redis with Node.js using **ioredis**
- Using Redis as a cache layer for APIs

---

### Tech Stack: 
Redis • Node.js • Docker • ioredis

### 👨‍💻 Author

Created with ❤️ by **Govind Garge**