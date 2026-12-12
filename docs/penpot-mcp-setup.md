# Penpot MCP setup for Codex

Each seat uses its own Penpot account and picks one connection below. Put the configuration in your personal Codex `config.toml` (normally `~/.codex/config.toml`). [Codex MCP configuration](https://developers.openai.com/codex/mcp)

## Hosted Penpot with a personal MCP key

1. Sign in to [Penpot](https://design.penpot.app) and open **Your account → Integrations → MCP Server**. Enable the server and create your personal MCP key if prompted.
2. Copy the server URL from the same panel. It includes your key in the `userToken` query parameter. In your personal Codex config, add the following table and replace the placeholder URL with the copied URL.

   ```toml
   [mcp_servers.penpot]
   url = "https://design.penpot.app/mcp/stream?userToken=YOUR_PERSONAL_MCP_KEY"
   ```

3. Open the Penpot design file. In the file menu choose **File → MCP Server → Connect**. The editor may show this as **MCP → Connect** in the toolbar. Check that the file shows **Connected** and keep its browser tab open. [Penpot hosted MCP instructions](https://help.penpot.app/mcp/#remote-mcp-server)

Treat the complete keyed URL like a password. Keep it in your personal config and out of command history, terminal output, screenshots, chat, and Git. Regenerate the key in Penpot if it is exposed, then update your personal config.

## Local Penpot MCP server

1. With Node.js 22 and npm available, start the official package and leave it running while you work.

   ```sh
   npx @penpot/mcp@stable
   ```

2. In your personal Codex config, point the connector to the local HTTP endpoint.

   ```toml
   [mcp_servers.penpot]
   url = "http://localhost:4401/mcp"
   ```

3. In the Penpot design file, select **Plugins → Load from URL**, enter `http://localhost:4400/manifest.json`, and open the local plugin. Click **Connect to MCP server** and keep the plugin open after it shows **Connected**. [Penpot local MCP instructions](https://help.penpot.app/mcp/#local-mcp-server)

## Verify the connection

Start a new Codex session after saving the config. In the Codex CLI, use `/mcp` to check that `penpot` is available. Ask Codex to list the pages in your connected file and confirm the result matches the file you opened. If the browser has suspended the Penpot tab, bring it to the foreground and reconnect.
