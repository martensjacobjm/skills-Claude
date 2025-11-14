---
name: claude-agent-sdk-skill
description: Official Python SDK from Anthropic for building powerful Claude agents with tool use, streaming, and MCP integration. Use when creating autonomous agents, integrating tools with Claude, or building complex AI workflows. Perfect for expanding Skill Seekers MCP functionality and adding advanced agent capabilities.
---

# Claude Agent SDK Skill

## Overview

The Claude Agent SDK is Anthropic's official Python SDK for building sophisticated agents with tool use, streaming responses, and Model Context Protocol integration.

## Why Claude Agent SDK?

- **Official Support**: Directly from Anthropic
- **Tool Use**: Built-in support for function calling
- **Streaming**: Real-time response streaming
- **MCP Compatible**: Seamless Model Context Protocol integration
- **Type Safe**: Full type hints support
- **Production Ready**: Battle-tested by Anthropic

## Installation

```bash
pip install claude-agent-sdk
```

## Quick Start

```python
from claude_agent_sdk import Agent, Tool

# Define a tool
def get_weather(location: str) -> str:
    """Get weather for a location."""
    return f"Weather in {location}: Sunny, 72°F"

# Create tool definition
weather_tool = Tool(
    name="get_weather",
    description="Get current weather for a location",
    function=get_weather,
    parameters={
        "type": "object",
        "properties": {
            "location": {"type": "string", "description": "City name"}
        },
        "required": ["location"]
    }
)

# Create agent
agent = Agent(
    api_key="your-api-key",
    tools=[weather_tool]
)

# Run agent
response = agent.run("What's the weather in San Francisco?")
print(response)
```

## Tool Integration

```python
from claude_agent_sdk import Agent, Tool
from typing import List

def search_docs(query: str, limit: int = 5) -> List[dict]:
    """Search documentation."""
    # Implementation here
    return [{"title": "Result 1", "content": "..."}]

def scrape_url(url: str) -> str:
    """Scrape content from URL."""
    # Implementation here
    return "Scraped content"

# Define tools
tools = [
    Tool(
        name="search_docs",
        description="Search documentation database",
        function=search_docs,
        parameters={
            "type": "object",
            "properties": {
                "query": {"type": "string"},
                "limit": {"type": "integer", "default": 5}
            },
            "required": ["query"]
        }
    ),
    Tool(
        name="scrape_url",
        description="Scrape content from a URL",
        function=scrape_url,
        parameters={
            "type": "object",
            "properties": {
                "url": {"type": "string", "description": "URL to scrape"}
            },
            "required": ["url"]
        }
    )
]

agent = Agent(api_key="your-key", tools=tools)
```

## Streaming Responses

```python
from claude_agent_sdk import Agent

agent = Agent(api_key="your-key")

# Stream responses
for chunk in agent.stream("Explain quantum computing"):
    print(chunk, end="", flush=True)
```

## MCP Integration

```python
from claude_agent_sdk import Agent
from claude_agent_sdk.mcp import MCPServer

# Create MCP server
mcp = MCPServer(
    name="skill-seekers",
    version="1.0.0",
    description="Documentation scraping tools"
)

# Register MCP tools
@mcp.tool()
def scrape_documentation(url: str) -> dict:
    """Scrape documentation from URL."""
    return {"content": "...", "metadata": {}}

@mcp.tool()
def generate_config(url: str) -> dict:
    """Generate scraping config for URL."""
    return {"selectors": [], "patterns": []}

# Create agent with MCP
agent = Agent(
    api_key="your-key",
    mcp_server=mcp
)
```

## Advanced Patterns

### Multi-Step Workflow

```python
from claude_agent_sdk import Agent, Workflow

workflow = Workflow()

@workflow.step()
def analyze_requirement(task: str) -> dict:
    """Analyze user requirement."""
    return {"analysis": "...", "next": "plan"}

@workflow.step()
def create_plan(analysis: dict) -> dict:
    """Create implementation plan."""
    return {"plan": [...], "next": "execute"}

@workflow.step()
def execute_plan(plan: dict) -> dict:
    """Execute the plan."""
    return {"result": "...", "status": "complete"}

agent = Agent(api_key="your-key", workflow=workflow)
result = agent.run("Build a web scraper")
```

### Error Handling

```python
from claude_agent_sdk import Agent, Tool
from claude_agent_sdk.exceptions import ToolError, AgentError

def safe_tool(param: str) -> str:
    """Tool with error handling."""
    try:
        # Tool logic
        return "result"
    except Exception as e:
        raise ToolError(f"Tool failed: {e}")

agent = Agent(api_key="your-key", tools=[safe_tool])

try:
    response = agent.run("task")
except AgentError as e:
    print(f"Agent error: {e}")
```

## Skill Seeker Integration

Expand Skill Seekers with Claude Agent SDK:

```python
from claude_agent_sdk import Agent, Tool
from skill_seekers.cli import doc_scraper
from typing import List, Dict

# Define Skill Seeker tools
def scrape_documentation_tool(url: str, format: str = "markdown") -> Dict:
    """Scrape documentation using Skill Seekers."""
    result = doc_scraper.scrape(url, format=format)
    return result

def batch_scrape_tool(urls: List[str]) -> List[Dict]:
    """Batch scrape multiple URLs."""
    results = []
    for url in urls:
        result = doc_scraper.scrape(url)
        results.append(result)
    return results

def generate_config_tool(url: str) -> Dict:
    """Generate scraping config for URL."""
    config = doc_scraper.generate_config(url)
    return config

# Create tools
tools = [
    Tool(
        name="scrape_docs",
        description="Scrape documentation from URL",
        function=scrape_documentation_tool,
        parameters={
            "type": "object",
            "properties": {
                "url": {"type": "string"},
                "format": {"type": "string", "enum": ["markdown", "json", "text"]}
            },
            "required": ["url"]
        }
    ),
    Tool(
        name="batch_scrape",
        description="Scrape multiple URLs",
        function=batch_scrape_tool,
        parameters={
            "type": "object",
            "properties": {
                "urls": {"type": "array", "items": {"type": "string"}}
            },
            "required": ["urls"]
        }
    ),
    Tool(
        name="generate_config",
        description="Generate scraping configuration",
        function=generate_config_tool,
        parameters={
            "type": "object",
            "properties": {
                "url": {"type": "string"}
            },
            "required": ["url"]
        }
    )
]

# Create agent
agent = Agent(
    api_key="your-anthropic-key",
    tools=tools,
    system_prompt="You are a documentation scraping assistant powered by Skill Seekers."
)

# Use agent
response = agent.run("Scrape the FastAPI documentation and summarize the key concepts")
```

## Best Practices

1. **Clear Tool Descriptions**: Write detailed descriptions for tools
2. **Type Safety**: Use type hints for all parameters
3. **Error Handling**: Implement proper error handling in tools
4. **Streaming**: Use streaming for long-running tasks
5. **MCP for Scale**: Use MCP for complex tool ecosystems
6. **Testing**: Test tools independently before integration

## Resources

- Repository: https://github.com/anthropics/claude-agent-sdk-python
- Documentation: https://github.com/anthropics/claude-agent-sdk-python/blob/main/README.md
- Examples: https://github.com/anthropics/claude-agent-sdk-python/tree/main/examples
- MCP Spec: https://github.com/modelcontextprotocol
