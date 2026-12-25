"use strict";

// Configure secrets in your hosting panel. Never commit real passwords.
const nodes = [{
  name: "Primary",
  url: `${process.env.LAVALINK_HOST || "localhost"}:${process.env.LAVALINK_PORT || "2333"}`,
  auth: process.env.LAVALINK_PASSWORD || "CHANGE_ME",
  secure: (process.env.LAVALINK_SECURE || "false") === "true"
}];

if (process.env.LAVALINK_BACKUP_HOST && process.env.LAVALINK_BACKUP_PORT && process.env.LAVALINK_BACKUP_PASSWORD) {
  nodes.push({
    name: "Backup",
    url: `${process.env.LAVALINK_BACKUP_HOST}:${process.env.LAVALINK_BACKUP_PORT}`,
    auth: process.env.LAVALINK_BACKUP_PASSWORD,
    secure: (process.env.LAVALINK_BACKUP_SECURE || "false") === "true"
  });
}

module.exports = { token: process.env.DISCORD_TOKEN || "", clientId: process.env.CLIENT_ID || "", nodes };
