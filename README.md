# YouTube MCP Server

Upload videos and Shorts to YouTube, schedule them with a title, a thumbnail and a privacy setting, and read their stats and comments, from Claude, ChatGPT, Cursor or any client that speaks the Model Context Protocol.

```
You: upload this video to YouTube as unlisted, title it "Roasting at home, part 1"
Claude: [upload_youtube_media] [post_to_youtube] Uploaded as unlisted.
```

The video goes out through the YouTube Data API on a connected channel. Nothing has to be finished in YouTube Studio afterwards.

## Install

The server runs over stdio and needs one environment variable: a Breakreach API key, which is what holds your connected YouTube channel. Sign up at [breakreach.com](https://www.breakreach.com), start the trial, connect your YouTube channel, then take the key from **Settings → API & MCP**. Breakreach is a paid service: without an active trial or plan the API answers 402.

**Claude Code**

```bash
claude mcp add youtube --env BREAKREACH_API_KEY=br_your_key -- npx -y @breakreach/youtube-mcp
```

**Claude Desktop** — `claude_desktop_config.json`

```json
{
  "mcpServers": {
    "youtube": {
      "command": "npx",
      "args": ["-y", "@breakreach/youtube-mcp"],
      "env": { "BREAKREACH_API_KEY": "br_your_key" }
    }
  }
}
```

**Cursor** — `~/.cursor/mcp.json`, same block as above.

**ChatGPT, and anything that wants a remote server**: ChatGPT connectors cannot run a local command, so point it at the hosted Breakreach server instead, `https://api.breakreach.com/mcp`, which covers YouTube and 20 other networks behind OAuth. Setup per client: [breakreach.com/agents](https://www.breakreach.com/agents).

## Tools

| Tool | What it does |
| --- | --- |
| `list_youtube_accounts` | The connected YouTube channels and their ids. Call it first. |
| `post_to_youtube` | Upload now: one video or Short, with its title, description, privacy and thumbnail. |
| `schedule_youtube_post` | Put it on the calendar at a time, at the next free slot, or as a draft. |
| `get_next_youtube_slot` | The next free slot in the posting schedule. |
| `upload_youtube_media` | A local file to an https URL YouTube can fetch. |
| `list_youtube_posts` | Drafts, scheduled, published and failed, with their ids. |
| `get_youtube_insights` | Views, likes, comments and duration of one video. |
| `get_youtube_account_stats` | Subscribers, total views and video count per channel. |
| `list_youtube_comments` | Recent comments on your videos. |

Every tool is named after the network, so an assistant reaches for the right one without being told which server to use. Set `BREAKREACH_WORKSPACE` if the account has several workspaces and you want one of them by default.

## What YouTube allows, and what this does about it

These are the platform's rules, not ours, and they are the part that usually breaks a home-made integration:

- **A video is required.** YouTube has no text or image posts through its API. An image sent next to the video becomes its thumbnail.
- **Shorts are decided by YouTube**, not by a flag: a vertical or square video of 3 minutes or less is shown as a Short.
- **Title and description.** The title is the first line of the text, or `settings.title`, cut at 100 characters; YouTube refuses `<` and `>` in it, so they are removed. The description holds up to 5,000 characters.
- **Privacy** is `public` unless `settings.privacyStatus` says `unlisted` or `private`.
- **Custom thumbnails need a verified channel.** On a channel that is not phone-verified, YouTube refuses the thumbnail: the video is published anyway and the answer carries a warning.
- **AI label.** Pass `aiGenerated: true` on a video made with AI and it goes out with YouTube's "altered or synthetic content" disclosure.
- **Scheduling** keeps the video at Breakreach and uploads it at the time you gave. It is not parked on YouTube as a private video beforehand.
- **Comments are read-only for now.** Replying needs a further YouTube permission that the connection does not ask for yet, so there is no reply tool here.
- **Watch time and retention** are not in `get_youtube_insights`: they sit behind YouTube Analytics, which this connection does not open.

## Why a single-network server

An assistant handed two dozen tools spread over twenty-one networks spends its first turn working out which one it wants. Handed `post_to_youtube`, it posts. If you do want every network in one place (YouTube, Instagram, TikTok, LinkedIn, X, Facebook, Threads, Pinterest, Bluesky, Reddit, Telegram, Discord, Slack, Mastodon, Pixelfed, WordPress, Ghost, Dev.to, Hashnode, Tumblr, Google Business Profile), that is the hosted server at `https://api.breakreach.com/mcp`.

Sister servers, same shape: [instagram-mcp](https://github.com/Breakreach/instagram-mcp), [linkedin-mcp](https://github.com/Breakreach/linkedin-mcp), [tiktok-mcp](https://github.com/Breakreach/tiktok-mcp), [twitter-mcp](https://github.com/Breakreach/twitter-mcp), [facebook-mcp](https://github.com/Breakreach/facebook-mcp), [threads-mcp](https://github.com/Breakreach/threads-mcp), [pinterest-mcp](https://github.com/Breakreach/pinterest-mcp).

## Questions people actually ask

**Is it free?** This server is MIT licensed, and free to use and change. It talks to Breakreach, which is paid: plans start at $29 a month and there is a 7-day trial. The key needs one of the two, for reading as well as publishing.

**Can it upload a Short?** Yes: send a vertical or square video of 3 minutes or less. YouTube files it as a Short on its own.

**Can it download videos or read transcripts?** No. It uploads to your channel and reads your own videos. Nothing here touches someone else's channel.

**Can it run without Breakreach?** No. The OAuth app, the token refresh, the video upload and the thumbnail step live there. A YouTube integration is mostly that work, not the HTTP call.

## Build it yourself

```bash
npm install
npm run build
node scripts/smoke.mjs   # MCP handshake, then the tool list
```

MIT licensed. Issues and pull requests welcome.
