// create-stats-message.js - posts the message the bot keeps up to date.
// Discord lets a bot edit only its own messages, so the bot posts it once.
// Usage: node scripts/create-stats-message.js   (posts in CHANNEL_ID)
// Then put the printed ID in .env as MESSAGE_ID and restart the bot.
const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config({ quiet: true });

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once("clientReady", async () => {
  try {
    const channel = await client.channels.fetch(process.env.CHANNEL_ID);
    const msg = await channel.send("Initializing S256 stats…");
    console.log(`MESSAGE_ID=${msg.id}`);
  } catch (err) {
    console.error("Could not post the stats message:", err.message);
    process.exitCode = 1;
  } finally {
    client.destroy();
  }
});

client.login(process.env.DISCORD_TOKEN);
