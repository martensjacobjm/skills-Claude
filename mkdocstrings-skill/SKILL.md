---
name: mkdocstrings-skill
description: Automatic documentation generation from Python code docstrings for MkDocs. Use when generating professional API documentation, publishing PyPI packages, or creating comprehensive project documentation. Trusted by Anthropic, FastAPI, Google, Microsoft, and NVIDIA. Perfect for generating documentation for Skill Seekers PyPI package.
---

# mkdocstrings Skill

## Overview

mkdocstrings automatically generates beautiful API documentation from Python docstrings within MkDocs sites. It's the industry standard for Python documentation used by major tech companies.

## Why mkdocstrings?

- **Auto-Generation**: Creates docs directly from code docstrings
- **MkDocs Integration**: Seamless integration with MkDocs
- **Industry Standard**: Used by Anthropic, FastAPI, Google, Microsoft, NVIDIA
- **Multiple Handlers**: Support for Python, Crystal, VBA and more
- **Customizable**: Full control over documentation appearance
- **Type Hints**: Understands Python type annotations

## Installation

```bash
pip install mkdocstrings[python]
```

## Quick Start

### Basic Setup

```yaml
# mkdocs.yml
site_name: My Project
theme:
  name: material

plugins:
  - search
  - mkdocstrings:
      handlers:
        python:
          options:
            show_source: true
            show_root_heading: true
```

### Document a Module

```markdown
# API Reference

::: mypackage.mymodule
    options:
      show_root_heading: true
      show_source: true
```

## Python Handler Options

### Common Options

```yaml
plugins:
  - mkdocstrings:
      handlers:
        python:
          options:
            # Headings
            show_root_heading: true
            show_root_toc_entry: true
            heading_level: 2

            # Members
            show_source: true
            show_object_full_path: false
            show_category_heading: true
            show_if_no_docstring: false

            # Signatures
            show_signature: true
            show_signature_annotations: true
            separate_signature: false

            # Docstrings
            docstring_style: google  # google, numpy, or sphinx
            docstring_section_style: table  # table, list, or spacy
```

## Docstring Styles

### Google Style

```python
def function(arg1: str, arg2: int) -> bool:
    """
    Summary line.

    Extended description of function.

    Args:
        arg1: Description of arg1
        arg2: Description of arg2

    Returns:
        Description of return value

    Raises:
        ValueError: Description of when this is raised

    Examples:
        >>> function("test", 42)
        True
    """
    return True
```

### NumPy Style

```python
def function(arg1: str, arg2: int) -> bool:
    """
    Summary line.

    Extended description of function.

    Parameters
    ----------
    arg1 : str
        Description of arg1
    arg2 : int
        Description of arg2

    Returns
    -------
    bool
        Description of return value

    Raises
    ------
    ValueError
        Description of when this is raised
    """
    return True
```

## Documenting Classes

```python
class MyClass:
    """
    A class for demonstration.

    This class shows how to document classes with mkdocstrings.

    Attributes:
        name: The name attribute
        value: The value attribute

    Examples:
        >>> obj = MyClass("test", 42)
        >>> obj.process()
        'Processed: test'
    """

    def __init__(self, name: str, value: int):
        """
        Initialize MyClass.

        Args:
            name: Object name
            value: Object value
        """
        self.name = name
        self.value = value

    def process(self) -> str:
        """
        Process the object.

        Returns:
            Processed string representation
        """
        return f"Processed: {self.name}"
```

## Advanced Features

### Selective Documentation

```markdown
# Document specific members
::: mypackage.MyClass
    options:
      members:
        - __init__
        - process
      show_source: false

# Exclude private members
::: mypackage
    options:
      filters:
        - "!^_"
```

### Cross-References

```python
def process_user(user_id: int) -> User:
    """
    Process user data.

    Args:
        user_id: The user ID

    Returns:
        A User object. See [User][mypackage.models.User] for details.
    """
    pass
```

## Project Structure

```
my-project/
├── docs/
│   ├── index.md
│   ├── api/
│   │   ├── module1.md
│   │   └── module2.md
│   └── guides/
│       └── tutorial.md
├── mypackage/
│   ├── __init__.py
│   ├── module1.py
│   └── module2.py
├── mkdocs.yml
└── pyproject.toml
```

## Complete MkDocs Configuration

```yaml
site_name: My Project Documentation
site_description: Comprehensive documentation for My Project
site_url: https://myproject.readthedocs.io

theme:
  name: material
  palette:
    - scheme: default
      primary: indigo
      accent: indigo
  features:
    - navigation.instant
    - navigation.tracking
    - navigation.sections
    - navigation.expand
    - search.suggest
    - search.highlight
    - content.code.annotate

plugins:
  - search
  - mkdocstrings:
      handlers:
        python:
          paths: [mypackage]
          options:
            show_source: true
            show_root_heading: true
            show_root_toc_entry: true
            show_signature_annotations: true
            show_symbol_type_heading: true
            show_symbol_type_toc: true
            signature_crossrefs: true
            docstring_style: google
            docstring_section_style: table
            merge_init_into_class: true

markdown_extensions:
  - pymdownx.highlight
  - pymdownx.superfences
  - pymdownx.inlinehilite
  - admonition
  - codehilite

nav:
  - Home: index.md
  - API Reference:
    - Module 1: api/module1.md
    - Module 2: api/module2.md
  - Guides:
    - Tutorial: guides/tutorial.md
```

## GitHub Pages Deployment

```yaml
# .github/workflows/docs.yml
name: Deploy Docs

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
        with:
          python-version: 3.x
      - run: pip install mkdocs-material mkdocstrings[python]
      - run: mkdocs gh-deploy --force
```

## Skill Seeker Integration

Generate documentation for Skill Seekers:

```yaml
# mkdocs.yml for Skill Seekers
site_name: Skill Seekers Documentation
site_description: AI-powered documentation scraper and knowledge extractor

theme:
  name: material
  palette:
    - scheme: default
      primary: deep purple
  features:
    - navigation.instant
    - navigation.sections
    - content.code.annotate

plugins:
  - search
  - mkdocstrings:
      handlers:
        python:
          paths: [src]
          options:
            show_source: true
            show_root_heading: true
            docstring_style: google
            merge_init_into_class: true

nav:
  - Home: index.md
  - Getting Started:
    - Installation: getting-started/installation.md
    - Quick Start: getting-started/quickstart.md
  - API Reference:
    - CLI: api/cli.md
    - Scrapers: api/scrapers.md
    - MCP Tools: api/mcp.md
  - Guides:
    - Configuration: guides/configuration.md
    - MCP Integration: guides/mcp.md
```

Create API docs:

```markdown
# docs/api/cli.md

# CLI Reference

::: skill_seekers.cli.doc_scraper
    options:
      show_root_heading: true
      show_source: true
      members:
        - scrape
        - batch
        - generate_config

# docs/api/mcp.md

# MCP Tools

::: skill_seekers.mcp.tools
    options:
      show_root_heading: true
      heading_level: 2
```

## Best Practices

1. **Consistent Docstrings**: Use same style throughout project
2. **Type Hints**: Always include type hints for better docs
3. **Examples**: Include examples in docstrings
4. **Cross-References**: Link related classes/functions
5. **Build Locally**: Test with `mkdocs serve` before deploying
6. **Version Control**: Document API changes in docstrings

## Resources

- Repository: https://github.com/mkdocstrings/mkdocstrings
- Documentation: https://mkdocstrings.github.io/
- Python Handler: https://mkdocstrings.github.io/python/
- Material Theme: https://squidfunk.github.io/mkdocs-material/
