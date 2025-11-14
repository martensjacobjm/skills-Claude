---
name: mcp-skill
description: Model Context Protocol - Official open protocol from Anthropic for standardized LLM-tool integration. Use when building tool ecosystems for AI, creating interoperable AI tools, or expanding from 9 to 15+ MCP tools. Industry standard for AI tool integration used by Claude, IDEs, and AI platforms.
---

# Model Context Protocol (MCP) Skill

## Overview

Model Context Protocol (MCP) is Anthropic's official open protocol for standardized integration between LLMs and external tools, enabling seamless tool discovery and execution.

## Why MCP?

- **Official Standard**: From Anthropic
- **Interoperability**: Works across AI platforms
- **Tool Discovery**: Automatic tool detection
- **Type Safe**: Schema-driven tool definitions
- **Scalable**: Build tool ecosystems
- **Claude Native**: Built-in Claude support

## Core Concepts

### Tools

Tools are functions that AI can call:

```python
{
    "name": "search",
    "description": "Search documentation",
    "parameters": {
        "type": "object",
        "properties": {
            "query": {"type": "string"}
        },
        "required": ["query"]
    }
}
```

### Resources

Resources are data sources:

```python
{
    "uri": "file://docs/api.md",
    "name": "API Documentation",
    "mimeType": "text/markdown"
}
```

### Prompts

Reusable prompt templates:

```python
{
    "name": "summarize",
    "description": "Summarize content",
    "arguments": [{"name": "content", "required": true}]
}
```

## Building MCP Server

```python
from mcp import MCPServer, Tool, Resource

server = MCPServer(
    name="skill-seekers",
    version="1.0.0"
)

@server.tool()
async def scrape_docs(url: str) -> dict:
    """Scrape documentation from URL."""
    return {"content": "...", "metadata": {}}

@server.tool()
async def search_docs(query: str, limit: int = 10) -> list:
    """Search documentation."""
    return [{"title": "...", "url": "..."}]

@server.resource("file://configs/*")
async def get_config(uri: str) -> str:
    """Get scraping configuration."""
    return open(uri).read()

# Start server
server.run()
```

## MCP Client

```python
from mcp import MCPClient

client = MCPClient()
await client.connect("http://localhost:3000")

# List available tools
tools = await client.list_tools()

# Call tool
result = await client.call_tool("scrape_docs", {"url": "https://example.com"})

# Access resource
content = await client.read_resource("file://configs/example.json")
```

## Skill Seeker MCP Expansion

Current: 9 MCP tools
Target: 15+ MCP tools

```python
from mcp import MCPServer

server = MCPServer(name="skill-seekers-expanded", version="2.0.0")

# Existing tools (9)
@server.tool()
async def scrape_documentation(url: str) -> dict: ...

@server.tool()
async def generate_config(url: str) -> dict: ...

@server.tool()
async def batch_scrape(urls: list) -> list: ...

# ... 6 more existing tools ...

# New tools (expand to 15+)
@server.tool()
async def scrape_with_auth(url: str, auth_token: str) -> dict:
    """Scrape authenticated content."""
    ...

@server.tool()
async def scrape_dynamic(url: str, wait_for: str) -> dict:
    """Scrape JavaScript-rendered content."""
    ...

@server.tool()
async def validate_scraping_config(config: dict) -> dict:
    """Validate scraping configuration."""
    ...

@server.tool()
async def optimize_selectors(url: str, target_data: str) -> dict:
    """Optimize CSS selectors for target data."""
    ...

@server.tool()
async def monitor_site_changes(url: str, schedule: str) -> dict:
    """Monitor website for changes."""
    ...

@server.tool()
async def extract_structured_data(url: str, schema: dict) -> dict:
    """Extract data matching schema."""
    ...
```

## MCP Configuration

```json
{
  "mcpServers": {
    "skill-seekers": {
      "command": "python",
      "args": ["-m", "skill_seekers.mcp"],
      "env": {
        "API_KEY": "..."
      }
    }
  }
}
```

## Tool Categories

1. **Scraping Tools**: Core scraping functionality
2. **Config Tools**: Configuration generation and validation
3. **Processing Tools**: Data transformation and extraction
4. **Monitoring Tools**: Change detection and tracking
5. **Optimization Tools**: Performance and accuracy improvements
6. **Integration Tools**: External service connections

## Best Practices

1. **Clear Descriptions**: Tool descriptions guide AI usage
2. **Type Safety**: Use JSON Schema for parameters
3. **Error Handling**: Return structured error responses
4. **Idempotency**: Tools should be safe to retry
5. **Documentation**: Document each tool thoroughly
6. **Versioning**: Version your MCP server properly

## Resources

- Repository: https://github.com/modelcontextprotocol
- Specification: https://github.com/modelcontextprotocol/specification
- Python SDK: https://github.com/modelcontextprotocol/python-sdk
- Examples: https://github.com/modelcontextprotocol/servers
