---
title: Connect an AI agent to the platform
nav: MCP
section: Tasks
order: 9
description: An MCP server that lets an AI agent find the services, read their APIs and call them, with a user's token.
updated: "2026-12-20"
services:
  - name: MCP
    baseUrl: https://mcp.project.trevorism.com
    swagger: https://mcp.project.trevorism.com/help
    source: https://github.com/trevorism/mcp
---

The MCP server at `https://mcp.project.trevorism.com/mcp` speaks MCP over HTTP and offers tools. An agent connects with
a user's token, and every tool calls the platform with that token, so the agent can do what the user can. MCP:
[Swagger](https://mcp.project.trevorism.com/help), [source on GitHub](https://github.com/trevorism/mcp).

## Connect

Get a refresh token from [Auth](/docs/auth), then register the server with your client. For Claude Code:

```sh
claude mcp add --transport http trevorism https://mcp.project.trevorism.com/mcp \
  --header "Authorization: Bearer $REFRESH_TOKEN"
```

The server redeems the refresh token for access tokens as it needs them, so a session lasts as long as the refresh
token does. An access token works too.

## Tools

| Tool | Does |
|---|---|
| `list_trevorism_services` | Lists every service in the registry, with its base URL |
| `describe_service` | Lists a service's routes and deployed version, from its OpenAPI spec |
| `call_trevorism_api` | Calls any route on a `trevorism.com` host with the user's token |
| `ping_service` | Checks that a service answers `pong` |
| `whoami` | Shows the token's subject, role, permissions and tenant |
| `list_object_types`, `list_objects`, `get_object`, `create_object` | Reads and creates [records](/docs/data) |
| `list_lists`, `get_list`, `get_list_content` | Reads lists |
| `list_test_suites`, `get_test_suite`, `register_test_suite`, `run_test_suite` | Works with [test suites](/docs/testing) |

Read-only tools carry MCP's read-only hint, so a client can allow them without asking.

## Call it directly

Any HTTP client can send the JSON-RPC requests itself:

```sh
curl -s https://mcp.project.trevorism.com/mcp \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"whoami","arguments":{}}}'
```

```json
{"jsonrpc":"2.0","id":1,"result":{"content":[{"type":"text","text":"{\"subject\":\"ada\",\"id\":\"<user-id>\",\"role\":\"user\",\"permissions\":\"CRUD\",\"tenant\":\"<tenant-guid>\",\"type\":\"user\",\"audience\":[\"trevorism.com\"],\"issuer\":\"https://trevorism.com\"}"}],"isError":false}}
```

The server answers `initialize`, `ping`, `tools/list` and `tools/call`.
