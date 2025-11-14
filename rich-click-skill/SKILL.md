---
name: rich-click-skill
description: Beautiful CLI help output with Rich formatting for Click applications. Use when enhancing existing Click CLIs, creating professional terminal interfaces, or improving CLI user experience with minimal code changes. Perfect for upgrading Skill Seekers CLI visual output.
---

# rich-click Skill

## Overview

rich-click automatically makes Click CLIs beautiful by integrating Rich formatting with minimal configuration changes.

## Why rich-click?

- **Zero Config**: Works with existing Click code
- **Beautiful Output**: Professional terminal formatting
- **Themes**: Customizable color schemes
- **Rich Integration**: Full Rich library features
- **Drop-in Replacement**: No code changes needed

## Installation

```bash
pip install rich-click
```

## Quick Start

```python
import rich_click as click

@click.command()
@click.option('--name', help='Your name')
def hello(name):
    """Say hello with beautiful formatting."""
    click.echo(f'Hello {name}!')

if __name__ == '__main__':
    hello()
```

## Global Configuration

```python
import rich_click as click

# Configure globally
click.rich_click.USE_RICH_MARKUP = True
click.rich_click.SHOW_ARGUMENTS = True
click.rich_click.GROUP_ARGUMENTS_OPTIONS = True
click.rich_click.STYLE_ERRORS_SUGGESTION = "yellow italic"
click.rich_click.ERRORS_SUGGESTION = "Try running the '--help' flag for more information."
```

## Custom Themes

```python
import rich_click as click

click.rich_click.STYLE_OPTION = "bold cyan"
click.rich_click.STYLE_ARGUMENT = "bold yellow"
click.rich_click.STYLE_COMMAND = "bold green"
click.rich_click.STYLE_SWITCH = "bold magenta"
```

## Skill Seeker Integration

```python
import rich_click as click
from rich.console import Console
from rich.table import Table

# Configure rich-click
click.rich_click.USE_MARKDOWN = True
click.rich_click.SHOW_ARGUMENTS = True

@click.group()
def cli():
    """Skill Seekers - AI-powered documentation scraper"""
    pass

@cli.command()
@click.argument('url')
@click.option('--format', type=click.Choice(['markdown', 'json', 'text']))
def scrape(url, format):
    """Scrape documentation from URL."""
    console = Console()
    console.print(f"[cyan]Scraping:[/cyan] {url}")

if __name__ == '__main__':
    cli()
```

## Resources

- Repository: https://github.com/ewels/rich-click
- Rich: https://rich.readthedocs.io/
