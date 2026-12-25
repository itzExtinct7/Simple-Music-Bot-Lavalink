# Simple Music Bot — Lavalink Edition

![Repository Views](https://api.visitorbadge.io/api/VisitorHit?user=itzExtinct7&repo=Simple-Music-Bot-Lavalink&label=Repository%20Views&countColor=%23C7F36B)


A Discord slash-command music bot built with **Discord.js v14**, **Lavalink v4**, and **Shoukaku**.

Created and maintained by **MR EXTINCT CODES**.

## Video tutorial

[Watch the setup tutorial on YouTube](https://youtu.be/oDoJB82Ry1A)

## Features

- Play tracks using a search query or a supported URL
- Add tracks and playlists to a per-server queue
- Automatically play the next queued track
- Track, queue, and off loop modes
- Playback controls: pause, resume, skip, and stop
- View the current track and upcoming queue
- Adjust playback volume
- Check Lavalink node connection, ping, player, and memory stats
- Optional second Lavalink node configuration

## Slash commands

| Command | Description |
| --- | --- |
| `/play query:` | Play a song or playlist from a search query or URL |
| `/queue` | Show the current track and upcoming queue |
| `/nowplaying` | Show the currently playing track |
| `/skip` | Skip the current track |
| `/pause` | Pause playback |
| `/resume` | Resume playback |
| `/stop` | Stop playback and clear the queue |
| `/volume` | Change the playback volume |
| `/loop mode:` | Set loop to off, current track, or queue |
| `/status` | Show Lavalink node status |

## Requirements

- Node.js **20 or newer**
- A Discord application and bot token
- A Lavalink **v4** server (the project README originally specifies v4.2.0 or newer)
- A Lavalink password and reachable host/port
- The bot invited to your server with the required application-command and voice permissions

## Installation

1. Download or clone this repository:

   ```bash
   git clone https://github.com/itzExtinct7/Simple-Music-Bot-Lavalink.git
   cd Simple-Music-Bot-Lavalink
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure the environment variables listed below in your hosting panel or process manager.

4. Start the bot:

   ```bash
   npm start
   ```

The bot registers its slash commands globally when it starts. Discord may take some time to display globally registered commands.

## Configuration

Set these environment variables in your host. Do not put real bot tokens or Lavalink passwords in source files or commit them to GitHub.

| Variable | Required | Description |
| --- | --- | --- |
| `DISCORD_TOKEN` | Yes | Discord bot token |
| `CLIENT_ID` | Yes | Discord application/client ID |
| `LAVALINK_HOST` | Yes | Primary Lavalink hostname |
| `LAVALINK_PORT` | Yes | Primary Lavalink port |
| `LAVALINK_PASSWORD` | Yes | Primary Lavalink password |
| `LAVALINK_SECURE` | If needed | Set to `true` when the Lavalink connection uses TLS/WSS; otherwise `false` |
| `LAVALINK_BACKUP_HOST` | No | Backup Lavalink hostname |
| `LAVALINK_BACKUP_PORT` | No | Backup Lavalink port |
| `LAVALINK_BACKUP_PASSWORD` | No | Backup Lavalink password |
| `LAVALINK_BACKUP_SECURE` | No | Backup TLS setting; defaults to `true` |

The backup node is added only when its host, port, and password are all provided. Configure a separate reachable Lavalink server if you want a backup node.

**Connection format:** Shoukaku expects the node address as `hostname:port` (without `https://`). The `secure` setting controls whether the connection uses TLS.

## Lavalink source support

Text searches are sent to Lavalink with the `ytsearch:` prefix. URL playback depends on the source managers and plugins configured on your Lavalink server. A URL is not guaranteed to work just because it is accepted by the bot.

## Hosting notes

- Keep the bot token and Lavalink password private.
- Make sure the configured Lavalink host and port are reachable from the bot host.
- Use matching TLS settings and ports for your Lavalink endpoint.
- Check the console output and `/status` if the node does not connect.
- The optional backup node is configuration support; failover behavior depends on your Lavalink setup and should be tested before relying on it.

## Project status

This repository contains the bot source code and setup instructions. It has **not been verified here with a live Discord bot and Lavalink server**, so test it in a private server before using it publicly.

## Credits

**MR EXTINCT CODES**
