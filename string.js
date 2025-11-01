const client = require('./client');

async function init() {
    // Cache the data
    await client.set('user:10', "Govind Garge")
    //set expiry, the user:10 key will expire after 10 second
    await client.expire("user:10", 10);
    //get the data from redis cache
    const result = await client.get('user:10');
    //log the result
    console.log("Result->", result);

    await client.call("JSON.SET", "bike", "$", JSON.stringify({ name: "Hyperion" }));
    const json_result = await client.call("JSON.GET", "bike", "$");
    console.log("🚲 Bike:", json_result);
}

init();