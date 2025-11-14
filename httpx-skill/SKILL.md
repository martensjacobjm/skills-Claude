---
name: httpx-skill
description: Modern async HTTP client with HTTP/2 support. Use when implementing async HTTP requests, upgrading from requests library, or requiring HTTP/2 functionality. Perfect drop-in replacement for requests with both sync and async APIs. Ideal for async scraping implementation in ASYNC_SUPPORT.md.
---

# HTTPX Skill

## Overview

HTTPX is a fully featured HTTP client for Python 3, which provides both sync and async APIs with HTTP/1.1 and HTTP/2 support. It's a modern alternative to the requests library.

## Why HTTPX?

- **Sync & Async**: Single library for both sync and async operations
- **HTTP/2 Support**: Modern protocol support
- **Drop-in Replacement**: Compatible with requests API
- **Type Hints**: Full type annotation support
- **Connection Pooling**: Efficient resource management
- **Timeout Control**: Fine-grained timeout configuration

## Installation

```bash
# Basic installation
pip install httpx

# With HTTP/2 support
pip install httpx[http2]

# With all extras
pip install httpx[http2,brotli]
```

## Quick Start

### Synchronous Requests

```python
import httpx

# Simple GET request
response = httpx.get('https://api.example.com/data')
print(response.json())

# POST request
response = httpx.post(
    'https://api.example.com/users',
    json={'name': 'Alice', 'email': 'alice@example.com'}
)

# With headers
headers = {'Authorization': 'Bearer token123'}
response = httpx.get('https://api.example.com/protected', headers=headers)
```

### Asynchronous Requests

```python
import httpx
import asyncio

async def fetch_data():
    async with httpx.AsyncClient() as client:
        response = await client.get('https://api.example.com/data')
        return response.json()

# Run async function
data = asyncio.run(fetch_data())
```

## Client Sessions

### Sync Client

```python
import httpx

# Reusable client with connection pooling
with httpx.Client() as client:
    # Multiple requests using same connection pool
    r1 = client.get('https://api.example.com/users')
    r2 = client.get('https://api.example.com/posts')
    r3 = client.get('https://api.example.com/comments')
```

### Async Client

```python
import httpx
import asyncio

async def fetch_multiple():
    async with httpx.AsyncClient() as client:
        # Concurrent requests
        tasks = [
            client.get('https://api.example.com/users'),
            client.get('https://api.example.com/posts'),
            client.get('https://api.example.com/comments')
        ]
        responses = await asyncio.gather(*tasks)
        return [r.json() for r in responses]

data = asyncio.run(fetch_multiple())
```

## Advanced Features

### Timeout Configuration

```python
import httpx

# Global timeout
client = httpx.Client(timeout=30.0)

# Fine-grained timeout
timeout = httpx.Timeout(
    connect=5.0,  # Time to establish connection
    read=10.0,    # Time to read response
    write=5.0,    # Time to write request
    pool=10.0     # Time to acquire connection from pool
)

client = httpx.Client(timeout=timeout)
```

### Custom Headers

```python
import httpx

headers = {
    'User-Agent': 'MyApp/1.0',
    'Accept': 'application/json',
    'Authorization': 'Bearer token123'
}

client = httpx.Client(headers=headers)
response = client.get('https://api.example.com/data')
```

### Query Parameters

```python
import httpx

# Dict params
params = {'search': 'python', 'limit': 10}
response = httpx.get('https://api.example.com/search', params=params)

# Multiple values for same key
params = [('tag', 'python'), ('tag', 'web')]
response = httpx.get('https://api.example.com/posts', params=params)
```

### Request Body

```python
import httpx

# JSON body
response = httpx.post(
    'https://api.example.com/users',
    json={'name': 'Alice'}
)

# Form data
data = {'username': 'alice', 'password': 'secret'}
response = httpx.post('https://example.com/login', data=data)

# Files
files = {'file': open('report.pdf', 'rb')}
response = httpx.post('https://api.example.com/upload', files=files)

# Multipart with data
files = {'file': ('report.pdf', open('report.pdf', 'rb'), 'application/pdf')}
data = {'description': 'Monthly report'}
response = httpx.post('https://api.example.com/upload', files=files, data=data)
```

## HTTP/2 Support

```python
import httpx

# Enable HTTP/2
client = httpx.Client(http2=True)

response = client.get('https://http2.example.com')
print(response.http_version)  # 'HTTP/2'
```

## Error Handling

```python
import httpx

try:
    response = httpx.get('https://api.example.com/data', timeout=10.0)
    response.raise_for_status()  # Raise exception for 4xx/5xx status
    data = response.json()
except httpx.TimeoutException:
    print("Request timed out")
except httpx.HTTPStatusError as e:
    print(f"HTTP error: {e.response.status_code}")
except httpx.RequestError as e:
    print(f"Request error: {e}")
```

## Streaming Responses

```python
import httpx

# Stream large responses
with httpx.stream('GET', 'https://example.com/large-file') as response:
    for chunk in response.iter_bytes():
        process_chunk(chunk)

# Stream to file
with httpx.stream('GET', 'https://example.com/video.mp4') as response:
    with open('video.mp4', 'wb') as f:
        for chunk in response.iter_bytes(chunk_size=8192):
            f.write(chunk)
```

## Authentication

```python
import httpx

# Basic auth
auth = ('username', 'password')
response = httpx.get('https://api.example.com/protected', auth=auth)

# Custom auth
class TokenAuth(httpx.Auth):
    def __init__(self, token):
        self.token = token

    def auth_flow(self, request):
        request.headers['Authorization'] = f'Bearer {self.token}'
        yield request

client = httpx.Client(auth=TokenAuth('my-token'))
```

## Retries and Redirects

```python
import httpx

# Custom redirect behavior
client = httpx.Client(follow_redirects=True, max_redirects=5)

# Transport with retry logic
transport = httpx.HTTPTransport(retries=3)
client = httpx.Client(transport=transport)
```

## Async Scraping Example

```python
import httpx
import asyncio
from typing import List

async def scrape_urls(urls: List[str]) -> List[dict]:
    """Scrape multiple URLs concurrently."""
    async with httpx.AsyncClient(timeout=30.0) as client:
        tasks = [fetch_url(client, url) for url in urls]
        results = await asyncio.gather(*tasks, return_exceptions=True)
        return results

async def fetch_url(client: httpx.AsyncClient, url: str) -> dict:
    """Fetch single URL."""
    try:
        response = await client.get(url)
        response.raise_for_status()
        return {'url': url, 'status': response.status_code, 'data': response.text}
    except Exception as e:
        return {'url': url, 'error': str(e)}

# Usage
urls = [
    'https://example.com/page1',
    'https://example.com/page2',
    'https://example.com/page3'
]
results = asyncio.run(scrape_urls(urls))
```

## Migrating from requests

### requests Code

```python
import requests

response = requests.get('https://api.example.com/data')
data = response.json()

session = requests.Session()
session.headers.update({'Authorization': 'Bearer token'})
response = session.get('https://api.example.com/users')
```

### HTTPX Equivalent

```python
import httpx

# Same API!
response = httpx.get('https://api.example.com/data')
data = response.json()

client = httpx.Client(headers={'Authorization': 'Bearer token'})
response = client.get('https://api.example.com/users')
```

## Skill Seeker Integration

To implement async support for Skill Seekers:

```python
import httpx
import asyncio
from typing import List

async def async_scrape_docs(urls: List[str]) -> List[str]:
    """
    Async documentation scraper using HTTPX.
    Replace in ASYNC_SUPPORT.md implementation.
    """
    async with httpx.AsyncClient(
        timeout=httpx.Timeout(30.0),
        follow_redirects=True,
        http2=True
    ) as client:
        tasks = [fetch_doc(client, url) for url in urls]
        results = await asyncio.gather(*tasks)
        return results

async def fetch_doc(client: httpx.AsyncClient, url: str) -> str:
    """Fetch single documentation page."""
    response = await client.get(url)
    response.raise_for_status()
    return response.text
```

## Best Practices

1. **Use Client Sessions**: Reuse clients for connection pooling
2. **Set Timeouts**: Always configure appropriate timeouts
3. **Handle Exceptions**: Catch httpx-specific exceptions
4. **Async for Concurrency**: Use AsyncClient for parallel requests
5. **Stream Large Files**: Use streaming for large downloads
6. **HTTP/2 for Performance**: Enable HTTP/2 when supported

## Performance Comparison

```python
import httpx
import time

# Sync sequential (slow)
start = time.time()
for i in range(10):
    httpx.get(f'https://api.example.com/item/{i}')
print(f"Sequential: {time.time() - start:.2f}s")

# Async concurrent (fast)
async def concurrent():
    async with httpx.AsyncClient() as client:
        tasks = [client.get(f'https://api.example.com/item/{i}') for i in range(10)]
        await asyncio.gather(*tasks)

start = time.time()
asyncio.run(concurrent())
print(f"Concurrent: {time.time() - start:.2f}s")
```

## Resources

- Repository: https://github.com/encode/httpx
- Documentation: https://www.python-httpx.org/
- API Reference: https://www.python-httpx.org/api/
- Async Guide: https://www.python-httpx.org/async/
