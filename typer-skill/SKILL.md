---
name: typer-skill
description: Modern CLI framework based on Python type hints from the FastAPI team. Use when building command-line interfaces, modernizing argparse-based CLIs, or creating user-friendly terminal applications. Ideal for upgrading doc_scraper.py CLI and other Skill Seekers command-line tools with automatic help generation and Rich integration.
---

# Typer Skill

## Overview

Typer is a library for building CLI applications based on Python type hints. From the creators of FastAPI, it provides automatic help generation, type validation, and beautiful terminal output with minimal boilerplate.

## Why Typer?

- **Type Hints**: Automatic CLI from Python type hints
- **Auto Help**: Beautiful help pages automatically generated
- **Rich Integration**: Built-in support for colorful terminal output
- **Less Boilerplate**: Minimal code compared to argparse/click
- **FastAPI-Style**: Familiar API if you know FastAPI
- **Auto-Completion**: Shell completion for bash, zsh, fish, PowerShell

## Installation

```bash
# Basic installation
pip install typer

# With Rich support (recommended)
pip install "typer[all]"
```

## Quick Start

### Basic CLI

```python
import typer

app = typer.Typer()

@app.command()
def hello(name: str):
    """Say hello to NAME."""
    typer.echo(f"Hello {name}")

@app.command()
def goodbye(name: str, formal: bool = False):
    """Say goodbye to NAME."""
    if formal:
        typer.echo(f"Goodbye {name}. Have a good day.")
    else:
        typer.echo(f"Bye {name}!")

if __name__ == "__main__":
    app()
```

Usage:
```bash
python main.py hello Alice
# Hello Alice

python main.py goodbye Bob --formal
# Goodbye Bob. Have a good day.

python main.py --help
# Beautiful auto-generated help
```

### Single Command

```python
import typer

def main(name: str, age: int = 0, verbose: bool = False):
    """
    Process user data.

    NAME: User's name (required)
    """
    if verbose:
        typer.echo(f"Processing: {name}, age: {age}")
    else:
        typer.echo(f"Hello {name}!")

if __name__ == "__main__":
    typer.run(main)
```

## Type Annotations

### Basic Types

```python
import typer
from typing import Optional

def process(
    name: str,              # Required string
    age: int = 25,          # Optional int with default
    ratio: float = 1.5,     # Float argument
    active: bool = False,   # Boolean flag
    count: Optional[int] = None  # Truly optional
):
    """Process data with various types."""
    typer.echo(f"{name}: {age} years, ratio={ratio}, active={active}")

if __name__ == "__main__":
    typer.run(process)
```

### Lists and Enums

```python
import typer
from typing import List
from enum import Enum

class Format(str, Enum):
    JSON = "json"
    YAML = "yaml"
    XML = "xml"

def convert(
    files: List[str],
    format: Format = Format.JSON,
    verbose: bool = False
):
    """Convert FILES to specified FORMAT."""
    for file in files:
        typer.echo(f"Converting {file} to {format.value}")

if __name__ == "__main__":
    typer.run(convert)
```

Usage:
```bash
python main.py file1.txt file2.txt --format yaml
```

## Arguments vs Options

```python
import typer

def greet(
    # Argument (positional, required)
    name: str = typer.Argument(..., help="User's name"),

    # Option (--flag, optional)
    age: int = typer.Option(None, help="User's age"),

    # Boolean flag
    formal: bool = typer.Option(False, "--formal", "-f")
):
    """Greet user by NAME."""
    greeting = f"Hello {name}"
    if age:
        greeting += f", {age} years old"
    if formal:
        greeting += ". How do you do?"
    typer.echo(greeting)

if __name__ == "__main__":
    typer.run(greet)
```

## Rich Output

```python
import typer
from rich.console import Console
from rich.table import Table

console = Console()

def show_users():
    """Display users in a beautiful table."""
    table = Table(title="Users")
    table.add_column("ID", style="cyan")
    table.add_column("Name", style="magenta")
    table.add_column("Status", style="green")

    table.add_row("1", "Alice", "Active")
    table.add_row("2", "Bob", "Inactive")

    console.print(table)

if __name__ == "__main__":
    typer.run(show_users)
```

## Progress Bars

```python
import typer
import time
from rich.progress import track

def process_files(files: list[str]):
    """Process FILES with a progress bar."""
    for file in track(files, description="Processing..."):
        # Simulate processing
        time.sleep(0.5)
        typer.echo(f"Processed {file}")

if __name__ == "__main__":
    typer.run(process_files)
```

## User Prompts

```python
import typer

def delete_user(username: str):
    """Delete user USERNAME (with confirmation)."""
    typer.echo(f"Deleting user: {username}")

    confirm = typer.confirm("Are you sure?")
    if not confirm:
        typer.echo("Cancelled")
        raise typer.Abort()

    # Proceed with deletion
    typer.echo(f"User {username} deleted")

def create_user():
    """Create a new user interactively."""
    name = typer.prompt("What's your name?")
    password = typer.prompt("Password", hide_input=True)
    age = typer.prompt("Age", type=int, default=18)

    typer.echo(f"Creating user: {name}, age: {age}")

if __name__ == "__main__":
    app = typer.Typer()
    app.command()(delete_user)
    app.command()(create_user)
    app()
```

## File Operations

```python
import typer
from pathlib import Path

def read_file(
    file: typer.FileText = typer.Argument(..., help="File to read"),
    output: typer.FileTextWrite = typer.Option("output.txt", help="Output file")
):
    """Read FILE and write processed content to output."""
    content = file.read()
    processed = content.upper()
    output.write(processed)
    typer.echo(f"Processed {file.name} -> {output.name}")

def process_path(
    path: Path = typer.Argument(..., exists=True, dir_okay=True, file_okay=True)
):
    """Process PATH (validates existence)."""
    if path.is_file():
        typer.echo(f"Processing file: {path}")
    elif path.is_dir():
        typer.echo(f"Processing directory: {path}")
        for item in path.iterdir():
            typer.echo(f"  - {item.name}")

if __name__ == "__main__":
    app = typer.Typer()
    app.command()(read_file)
    app.command()(process_path)
    app()
```

## Subcommands

```python
import typer

app = typer.Typer()
user_app = typer.Typer()
app.add_typer(user_app, name="user", help="User management")

@user_app.command("create")
def create_user(name: str):
    """Create a new user."""
    typer.echo(f"Creating user: {name}")

@user_app.command("delete")
def delete_user(name: str):
    """Delete user."""
    typer.echo(f"Deleting user: {name}")

@user_app.command("list")
def list_users():
    """List all users."""
    typer.echo("Users: Alice, Bob, Charlie")

@app.command()
def status():
    """Show system status."""
    typer.echo("System: OK")

if __name__ == "__main__":
    app()
```

Usage:
```bash
python main.py user create Alice
python main.py user list
python main.py status
```

## Error Handling

```python
import typer
from rich.console import Console

console = Console()

def process_data(file: str):
    """Process data from FILE."""
    try:
        with open(file) as f:
            data = f.read()
        typer.secho(f"Processed {len(data)} bytes", fg=typer.colors.GREEN)
    except FileNotFoundError:
        console.print(f"[red]Error: File {file} not found[/red]")
        raise typer.Exit(code=1)
    except Exception as e:
        console.print(f"[red]Error: {e}[/red]")
        raise typer.Exit(code=1)

if __name__ == "__main__":
    typer.run(process_data)
```

## Migrating from Argparse

### Argparse Code

```python
import argparse

parser = argparse.ArgumentParser(description="Process files")
parser.add_argument("input", help="Input file")
parser.add_argument("--output", "-o", default="out.txt", help="Output file")
parser.add_argument("--verbose", "-v", action="store_true")
parser.add_argument("--count", "-c", type=int, default=1)

args = parser.parse_args()
print(f"Processing {args.input} -> {args.output}")
```

### Typer Equivalent

```python
import typer

def process(
    input: str = typer.Argument(..., help="Input file"),
    output: str = typer.Option("out.txt", "--output", "-o", help="Output file"),
    verbose: bool = typer.Option(False, "--verbose", "-v"),
    count: int = typer.Option(1, "--count", "-c")
):
    """Process files."""
    typer.echo(f"Processing {input} -> {output}")

if __name__ == "__main__":
    typer.run(process)
```

## Skill Seeker Integration

Modernize doc_scraper.py CLI:

```python
import typer
from pathlib import Path
from rich.console import Console
from rich.progress import track

app = typer.Typer()
console = Console()

@app.command()
def scrape(
    url: str = typer.Argument(..., help="Documentation URL to scrape"),
    output: Path = typer.Option("output.md", help="Output markdown file"),
    format: str = typer.Option("markdown", help="Output format"),
    verbose: bool = typer.Option(False, "--verbose", "-v")
):
    """
    Scrape documentation from URL and save to file.

    Example:
        python doc_scraper.py scrape https://docs.python.org
    """
    if verbose:
        console.print(f"[cyan]Scraping: {url}[/cyan]")

    # Scraping logic here
    console.print(f"[green]✓[/green] Saved to {output}")

@app.command()
def batch(
    urls_file: Path = typer.Argument(..., exists=True, help="File with URLs"),
    output_dir: Path = typer.Option("output/", help="Output directory")
):
    """Scrape multiple URLs from file."""
    with open(urls_file) as f:
        urls = [line.strip() for line in f if line.strip()]

    output_dir.mkdir(exist_ok=True)

    for url in track(urls, description="Scraping..."):
        # Scrape each URL
        console.print(f"  Scraped: {url}")

if __name__ == "__main__":
    app()
```

## Advanced Features

### Callbacks and Context

```python
import typer

app = typer.Typer()

@app.callback()
def main(verbose: bool = False):
    """
    CLI tool with global options.
    """
    if verbose:
        typer.echo("Verbose mode enabled")

@app.command()
def cmd1():
    """First command."""
    typer.echo("Command 1")

@app.command()
def cmd2():
    """Second command."""
    typer.echo("Command 2")

if __name__ == "__main__":
    app()
```

### Testing

```python
from typer.testing import CliRunner
import typer

app = typer.Typer()

@app.command()
def hello(name: str):
    typer.echo(f"Hello {name}")

# Test
runner = CliRunner()

def test_hello():
    result = runner.invoke(app, ["hello", "Alice"])
    assert result.exit_code == 0
    assert "Hello Alice" in result.output
```

## Best Practices

1. **Use Type Hints**: Leverage Python type hints for automatic validation
2. **Rich Integration**: Use Rich for beautiful output
3. **Clear Help**: Write descriptive docstrings and help text
4. **Validation**: Use Typer's built-in validation features
5. **Exit Codes**: Return appropriate exit codes for scripts
6. **Progressive Disclosure**: Start simple, add complexity as needed

## Common Patterns

### Config File Support

```python
import typer
from pathlib import Path
import json

def load_config(config: Path = typer.Option(None, help="Config file")):
    """Load configuration from file."""
    if config:
        with open(config) as f:
            return json.load(f)
    return {}
```

### Verbose Logging

```python
import typer
import logging

def setup_logging(verbose: bool):
    level = logging.DEBUG if verbose else logging.INFO
    logging.basicConfig(level=level)

def main(verbose: bool = typer.Option(False, "--verbose", "-v")):
    setup_logging(verbose)
    logging.info("Starting...")
```

## Resources

- Repository: https://github.com/fastapi/typer
- Documentation: https://typer.tiangolo.com/
- Tutorial: https://typer.tiangolo.com/tutorial/
- Rich: https://rich.readthedocs.io/
