---
name: scrapling-skill
description: Advanced adaptive web scraping using Scrapling, a modern scraper that learns from website changes with 92% test coverage. Use when upgrading from BeautifulSoup, implementing robust web scraping, or handling dynamic websites that frequently change structure. Ideal for replacing doc_scraper.py BeautifulSoup logic with faster, more reliable scraping.
---

# Scrapling Skill

## Overview

Scrapling is an adaptive web scraping library that automatically relocates elements when websites update. It's significantly faster than BeautifulSoup with 92% test coverage and full type hints support.

## Why Scrapling?

- **Adaptive Element Location**: Automatically learns and adjusts when website structure changes
- **92% Test Coverage**: Production-ready reliability
- **Full Type Hints**: Better IDE support and type safety
- **Much Faster**: Significantly outperforms BeautifulSoup
- **Modern API**: Clean, intuitive interface

## Installation

```bash
pip install scrapling
```

## Quick Start

### Basic Scraping

```python
from scrapling import Fetcher

# Fetch and parse a webpage
page = Fetcher.get('https://example.com')

# Find elements
title = page.find('h1').text()
links = page.find_all('a')

for link in links:
    print(f"{link.text()} -> {link.get_attribute('href')}")
```

### Adaptive Element Selection

```python
from scrapling import Fetcher

# Scrapling learns element locations
page = Fetcher.get('https://example.com/products')

# Find product elements adaptively
products = page.find_all('.product-card')

for product in products:
    name = product.find('.product-name').text()
    price = product.find('.price').text()
    print(f"{name}: {price}")
```

### JavaScript-Rendered Content

```python
from scrapling import Fetcher

# Enable JavaScript rendering
page = Fetcher.get('https://spa-app.com', headless=True)

# Wait for dynamic content
page.wait_for('.dynamic-content')
content = page.find('.dynamic-content').text()
```

## Upgrading from BeautifulSoup

### BeautifulSoup Code

```python
from bs4 import BeautifulSoup
import requests

response = requests.get('https://example.com')
soup = BeautifulSoup(response.content, 'html.parser')

titles = soup.find_all('h2', class_='article-title')
for title in titles:
    print(title.get_text())
```

### Scrapling Equivalent

```python
from scrapling import Fetcher

page = Fetcher.get('https://example.com')
titles = page.find_all('h2.article-title')

for title in titles:
    print(title.text())
```

## Advanced Features

### Handling Pagination

```python
from scrapling import Fetcher

url = 'https://example.com/page/1'
all_items = []

while url:
    page = Fetcher.get(url)
    items = page.find_all('.item')
    all_items.extend([item.text() for item in items])

    # Find next page link
    next_link = page.find('a.next-page')
    url = next_link.get_attribute('href') if next_link else None
```

### Form Submission

```python
from scrapling import Fetcher

# Submit a search form
page = Fetcher.post('https://example.com/search', data={
    'query': 'python',
    'category': 'programming'
})

results = page.find_all('.search-result')
```

### Custom Headers & Authentication

```python
from scrapling import Fetcher

headers = {
    'User-Agent': 'MyBot/1.0',
    'Authorization': 'Bearer token123'
}

page = Fetcher.get('https://api.example.com/data', headers=headers)
```

### Table Extraction

```python
from scrapling import Fetcher

page = Fetcher.get('https://example.com/table')
table = page.find('table')

# Extract as list of rows
rows = table.find_all('tr')
data = []

for row in rows:
    cells = row.find_all(['td', 'th'])
    data.append([cell.text() for cell in cells])
```

## Async Support

```python
import asyncio
from scrapling import AsyncFetcher

async def scrape_multiple():
    urls = [
        'https://example.com/page1',
        'https://example.com/page2',
        'https://example.com/page3'
    ]

    tasks = [AsyncFetcher.get(url) for url in urls]
    pages = await asyncio.gather(*tasks)

    for page in pages:
        print(page.find('title').text())

asyncio.run(scrape_multiple())
```

## Error Handling

```python
from scrapling import Fetcher
from scrapling.exceptions import FetchError, ParseError

try:
    page = Fetcher.get('https://example.com', timeout=10)
    title = page.find('h1').text()
except FetchError as e:
    print(f"Failed to fetch page: {e}")
except ParseError as e:
    print(f"Failed to parse element: {e}")
```

## Best Practices

1. **Use CSS Selectors**: Scrapling supports modern CSS selectors for precise targeting
2. **Handle Timeouts**: Always set appropriate timeout values
3. **Respect robots.txt**: Check website's robots.txt before scraping
4. **Rate Limiting**: Add delays between requests to avoid overwhelming servers
5. **User-Agent**: Set a descriptive User-Agent header
6. **Error Handling**: Always wrap scraping code in try-except blocks

## Skill Seeker Integration

To upgrade doc_scraper.py from BeautifulSoup to Scrapling:

```python
# In src/skill_seekers/cli/doc_scraper.py:790
# Replace BeautifulSoup logic with:

from scrapling import Fetcher

def scrape_documentation(url: str) -> str:
    """Scrape documentation using Scrapling."""
    try:
        page = Fetcher.get(url, timeout=30)

        # Find main content adaptively
        content = page.find('main, article, .content')

        if content:
            return content.text()
        else:
            # Fallback to body
            return page.find('body').text()
    except Exception as e:
        logger.error(f"Scraping failed: {e}")
        raise
```

## Performance Tips

- Use `find()` instead of `find_all()` when you only need one element
- Enable caching for frequently accessed pages
- Use async for scraping multiple pages
- Consider using selectors instead of XPath for better performance

## Resources

- Repository: https://github.com/D4Vinci/Scrapling
- Documentation: Check repo README for detailed API docs
- Issue Tracker: Report bugs and request features on GitHub
