# Reportei Connect plugin for Hermes Agent

The official [Reportei Connect](https://reportei.com/connect/en) plugin for [Hermes Agent](https://hermesagent.com). Connect your customers' marketing accounts, then read metrics, publish posts, manage ads and run actions in other apps by chatting.

It is a portable Agent Plugins package with configuration only: `plugin.json` and `mcp.json`, which points to the hosted MCP server at `https://connect.reportei.com/mcp/v1` (Streamable HTTP). It has no plugin code and no API key.

## What you need

A Reportei Connect account. The free plan includes 2 connected accounts. [Create an account](https://app.connect.reportei.com).

## Install

```bash
hermes plugins install reportei-connect
hermes plugins enable reportei-connect
```

Then add the server and sign in with your Connect account:

```bash
hermes mcp add reportei-connect --url https://connect.reportei.com/mcp/v1 --auth oauth
hermes mcp test reportei-connect
```

Or put it in `~/.hermes/config.yaml` and run `hermes mcp login reportei-connect`:

```yaml
mcp_servers:
  reportei-connect:
    url: "https://connect.reportei.com/mcp/v1"
    auth: oauth
    trust: untrusted
```

Keep `trust: untrusted` in that entry, so Hermes asks before the tools that write.

Try it: *"List my Connect customers"*, then *"Create a link for this customer to connect their Instagram"*.

## Disclosure

- Every tool call goes to Reportei Connect's hosted server (`connect.reportei.com`) and acts on the signed-in user's Connect account. The tools are served by that server at runtime and are not part of this package.
- Posts are published publicly on the connected social accounts.
- Ads tools create and change real campaigns, which spend the ad account's budget. Everything created starts paused, and turning it on or raising the budget of something that is on needs a second, confirmed call.
- Other tools create, change and delete customers, connected accounts and webhook endpoints, and run write actions in the third-party apps a customer connected.
- Hermes stores the OAuth tokens. This package stores no credentials, reads no environment variables or local files, runs no scripts or background processes, and sends no telemetry.

## Links

- [MCP documentation](https://developers.reportei.com/en/connect/mcp)
- [Terms of use](https://app.connect.reportei.com/legal/terms?lang=en) and [privacy policy](https://reportei.com/en/privacy-policy-reportei/)
- Support: dev@reportei.com

## License

[MIT](LICENSE)
