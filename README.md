# Reportei Connect: skill and MCP server for AI agents

[Reportei Connect](https://reportei.com/connect/en) connects your SaaS or AI agent to your customers' accounts, without you building OAuth for each platform. With one API you read metrics, publish posts, manage ads and run actions in other apps.

This repository has the two official ways to use Connect with an AI agent:

| | What it does | Use it when |
|---|---|---|
| **Skill** | Teaches a coding agent the flow and the rules of the Connect API | You are building Connect into your product |
| **MCP server** | Gives the assistant tools that act on your Connect account | You want to operate Connect by chatting |

## Install the skill

```bash
npx skills add reportei/connect-skill
```

It works with Claude Code, Cursor, Codex, Gemini CLI and other agents that support [Agent Skills](https://agentskills.io). Then ask, for example:

> Add Reportei Connect to this project so my customers can connect their Instagram and see their metrics.

The skill reads your API key from the `CONNECT_API_KEY` environment variable. No account yet? The agent can follow the [setup guide](https://app.connect.reportei.com/provision.md).

## Connect the MCP server

```text
https://connect.reportei.com/mcp/v1
```

It is a remote server (Streamable HTTP), and you authorize it by signing in to your Connect account. See the [setup for each assistant](https://developers.reportei.com/en/connect/mcp).

Everything created in ads starts paused, and turning it on asks for your confirmation.

## Links

- [Documentation](https://developers.reportei.com/en/connect)
- [Let your customers connect their accounts without building OAuth](https://developers.reportei.com/en/connect/social-media-oauth)
- [SDKs for Node.js, Python, PHP and Go](https://github.com/reportei/connect-sdk)
- [OpenAPI](https://connect.reportei.com/openapi.json) and [llms.txt](https://connect.reportei.com/llms.txt)
- [Create a free account](https://app.connect.reportei.com)
- [Terms of use](https://app.connect.reportei.com/legal/terms?lang=en) and [privacy policy](https://reportei.com/en/privacy-policy-reportei/)

The files in `skills/` are copied every day from [developers.reportei.com](https://developers.reportei.com/.well-known/skills/reportei-connect/SKILL.md), so changes made here are overwritten. To report a problem, open an issue.

## License

[MIT](LICENSE)
