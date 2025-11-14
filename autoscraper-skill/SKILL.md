---
name: autoscraper-skill
description: Smart automatic web scraper that learns scraping rules from sample data. Use when automating config generation, learning scraping patterns from examples, or minimizing manual configuration for web scraping tasks. Perfect for automating generate_config MCP tool in Skill Seekers.
---

# AutoScraper Skill

## Overview

AutoScraper is an intelligent web scraper that learns scraping rules by analyzing sample data you provide, requiring minimal manual configuration.

## Why AutoScraper?

- **Learn from Examples**: Provide samples, it learns the pattern
- **Minimal Configuration**: No manual CSS selector writing
- **Auto-Generate Rules**: Creates reusable scraping rules
- **Pattern Recognition**: Identifies similar elements automatically
- **Adaptive**: Works across similar pages

## Installation

```bash
pip install autoscraper
```

## Quick Start

```python
from autoscraper import AutoScraper

url = 'https://example.com/products'
wanted_list = ["Product 1", "$19.99", "In Stock"]

scraper = AutoScraper()
result = scraper.build(url, wanted_list)

print(result)
```

## Learning from Examples

```python
from autoscraper import AutoScraper

scraper = AutoScraper()

# Train on one page
url = 'https://stackoverflow.com/questions/2081586/web-scraping-with-python'
wanted_list = ['Web scraping with Python']

result = scraper.build(url, wanted_list)

# Use on similar pages
new_url = 'https://stackoverflow.com/questions/12345/another-question'
new_result = scraper.get_result_similar(new_url)
```

## Saving and Loading Models

```python
from autoscraper import AutoScraper

scraper = AutoScraper()
scraper.build(url, wanted_list)

# Save model
scraper.save('scraper_model')

# Load model
loaded_scraper = AutoScraper()
loaded_scraper.load('scraper_model')
```

## Skill Seeker Integration

```python
from autoscraper import AutoScraper
from typing import List, Dict

def auto_generate_config(url: str, examples: List[str]) -> Dict:
    """
    Auto-generate scraping config using AutoScraper.
    For use in Skill Seekers generate_config MCP tool.
    """
    scraper = AutoScraper()

    # Learn from examples
    scraper.build(url, examples)

    # Extract rules
    rules = scraper.get_rules()

    # Convert to Skill Seekers config format
    config = {
        'url': url,
        'selectors': rules,
        'patterns': scraper.get_result_exact(url)
    }

    # Save for reuse
    scraper.save(f'configs/{url.replace("/", "_")}')

    return config
```

## Resources

- Repository: https://github.com/alirezamika/autoscraper
- Documentation: Check README for API details
