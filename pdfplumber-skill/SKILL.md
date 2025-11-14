---
name: pdfplumber-skill
description: Advanced PDF text and table extraction with visual debugging capabilities. Use when extracting tables from PDFs, analyzing PDF layout, or debugging PDF content extraction issues. Superior to basic pypdf for complex table extraction. Ideal for improving pdf_scraper.py table extraction in Skill Seekers.
---

# pdfplumber Skill

## Overview

pdfplumber is a powerful library for extracting text and tables from PDFs with detailed information about every PDF object. It excels at table extraction and provides visual debugging tools.

## Why pdfplumber?

- **Superior Table Extraction**: Best-in-class table detection and extraction
- **Visual Debugging**: See exactly what pdfplumber is detecting
- **Layout Preservation**: Maintains spatial relationships in text
- **Detailed Information**: Access to every character, line, rect on each page
- **Flexible Configuration**: Fine-tune extraction with custom settings

## Installation

```bash
pip install pdfplumber
```

## Quick Start

### Basic Text Extraction

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    # Extract text from first page
    first_page = pdf.pages[0]
    text = first_page.extract_text()
    print(text)

    # Extract from all pages
    full_text = ""
    for page in pdf.pages:
        full_text += page.extract_text()
```

### Table Extraction

```python
import pdfplumber

with pdfplumber.open("report.pdf") as pdf:
    for i, page in enumerate(pdf.pages):
        tables = page.extract_tables()

        for j, table in enumerate(tables):
            print(f"Table {j+1} on page {i+1}:")
            for row in table:
                print(row)
            print()
```

## Advanced Table Extraction

### Convert Tables to DataFrame

```python
import pdfplumber
import pandas as pd

def extract_tables_to_dataframes(pdf_path: str) -> list[pd.DataFrame]:
    """Extract all tables as pandas DataFrames."""
    dfs = []

    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables()

            for table in tables:
                if table and len(table) > 1:  # Has headers and data
                    # Use first row as headers
                    df = pd.DataFrame(table[1:], columns=table[0])
                    dfs.append(df)

    return dfs

# Usage
dfs = extract_tables_to_dataframes("report.pdf")
for i, df in enumerate(dfs):
    df.to_excel(f"table_{i+1}.xlsx", index=False)
```

### Custom Table Settings

```python
import pdfplumber

# Fine-tune table detection
table_settings = {
    "vertical_strategy": "lines",  # or "text", "lines_strict", "text_strict"
    "horizontal_strategy": "lines",
    "explicit_vertical_lines": [],
    "explicit_horizontal_lines": [],
    "snap_tolerance": 3,
    "join_tolerance": 3,
    "edge_min_length": 3,
    "min_words_vertical": 3,
    "min_words_horizontal": 1,
}

with pdfplumber.open("complex.pdf") as pdf:
    page = pdf.pages[0]
    tables = page.extract_tables(table_settings)
```

## Text Extraction with Layout

### Preserve Layout

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Extract with layout preservation
    text = page.extract_text(layout=True)
    print(text)

    # Extract specific text direction
    text_ltr = page.extract_text(layout=True, x_tolerance=3, y_tolerance=3)
```

### Extract by Region

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Define bounding box (x0, top, x1, bottom)
    bbox = (0, 50, 400, 300)

    # Extract text from region
    cropped_page = page.within_bbox(bbox)
    text = cropped_page.extract_text()
```

## Visual Debugging

### Visualize Tables

```python
import pdfplumber
from PIL import Image

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Create image with table detection visualization
    im = page.to_image(resolution=150)

    # Draw detected tables
    tables = page.find_tables()
    for table in tables:
        im.draw_rect(table.bbox, stroke="red", stroke_width=2)

    # Save visualization
    im.save("debug_tables.png")
```

### Visualize Words and Lines

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]
    im = page.to_image()

    # Draw all words
    im.draw_rects(page.extract_words())

    # Draw all lines
    im.draw_lines(page.lines)

    im.save("debug_layout.png")
```

## Working with PDF Objects

### Access Characters

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Get all characters
    chars = page.chars

    for char in chars[:10]:  # First 10 characters
        print(f"'{char['text']}' at ({char['x0']}, {char['top']})")
        print(f"  Font: {char['fontname']}, Size: {char['size']}")
```

### Access Lines and Rectangles

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Get all lines
    for line in page.lines:
        print(f"Line from ({line['x0']}, {line['y0']}) to ({line['x1']}, {line['y1']})")

    # Get all rectangles
    for rect in page.rects:
        print(f"Rect: {rect['x0']}, {rect['top']}, {rect['x1']}, {rect['bottom']}")
```

## Advanced Features

### Filter Objects

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Filter characters by font size
    large_text = [c for c in page.chars if c['size'] > 12]

    # Filter by position
    header_text = page.filter(lambda obj: obj['top'] < 100)
    text = header_text.extract_text()
```

### Multi-Column Text

```python
import pdfplumber

def extract_columns(page, num_columns=2):
    """Extract text from multi-column layout."""
    width = page.width / num_columns
    columns = []

    for i in range(num_columns):
        bbox = (i * width, 0, (i + 1) * width, page.height)
        column_page = page.within_bbox(bbox)
        columns.append(column_page.extract_text())

    return columns

with pdfplumber.open("newspaper.pdf") as pdf:
    page = pdf.pages[0]
    columns = extract_columns(page, num_columns=3)

    for i, col_text in enumerate(columns):
        print(f"Column {i+1}:")
        print(col_text)
        print()
```

### Extract Images

```python
import pdfplumber
from PIL import Image
import io

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    for i, img in enumerate(page.images):
        # Get image bbox
        bbox = (img['x0'], img['top'], img['x1'], img['bottom'])

        # Crop page to image area
        cropped = page.within_bbox(bbox)

        # Convert to PIL Image
        im = cropped.to_image(resolution=300)
        im.save(f"image_{i}.png")
```

## Combining with pandas

### Extract All Tables to Excel

```python
import pdfplumber
import pandas as pd
from pathlib import Path

def pdf_to_excel(pdf_path: str, output_path: str):
    """Extract all tables from PDF to Excel with multiple sheets."""
    with pdfplumber.open(pdf_path) as pdf:
        with pd.ExcelWriter(output_path, engine='openpyxl') as writer:
            table_count = 0

            for page_num, page in enumerate(pdf.pages):
                tables = page.extract_tables()

                for table in tables:
                    if table and len(table) > 1:
                        df = pd.DataFrame(table[1:], columns=table[0])

                        # Clean up column names
                        df.columns = df.columns.str.strip()

                        # Write to sheet
                        sheet_name = f"Page{page_num+1}_Table{table_count+1}"
                        df.to_excel(writer, sheet_name=sheet_name, index=False)
                        table_count += 1

# Usage
pdf_to_excel("report.pdf", "extracted_tables.xlsx")
```

## Error Handling and Validation

```python
import pdfplumber

def safe_extract_tables(pdf_path: str) -> dict:
    """Safely extract tables with error handling."""
    results = {
        'success': False,
        'tables': [],
        'errors': []
    }

    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page_num, page in enumerate(pdf.pages):
                try:
                    tables = page.extract_tables()

                    if tables:
                        for table in tables:
                            if table:  # Non-empty table
                                results['tables'].append({
                                    'page': page_num + 1,
                                    'data': table
                                })
                except Exception as e:
                    results['errors'].append(f"Page {page_num+1}: {str(e)}")

            results['success'] = True

    except Exception as e:
        results['errors'].append(f"PDF Error: {str(e)}")

    return results
```

## Skill Seeker Integration

Improve pdf_scraper.py:

```python
import pdfplumber
import pandas as pd
from pathlib import Path
from typing import List, Dict

def enhanced_pdf_scraper(pdf_path: str, output_dir: Path) -> Dict:
    """
    Enhanced PDF scraper using pdfplumber.
    Replaces current pdf_scraper.py logic.
    """
    output_dir.mkdir(exist_ok=True)
    results = {
        'text_file': None,
        'tables': [],
        'metadata': {}
    }

    with pdfplumber.open(pdf_path) as pdf:
        # Extract metadata
        results['metadata'] = {
            'pages': len(pdf.pages),
            'producer': pdf.metadata.get('Producer', ''),
            'creator': pdf.metadata.get('Creator', '')
        }

        # Extract full text
        full_text = ""
        for page in pdf.pages:
            full_text += page.extract_text() + "\n\n"

        text_file = output_dir / "extracted_text.txt"
        text_file.write_text(full_text)
        results['text_file'] = str(text_file)

        # Extract tables
        for page_num, page in enumerate(pdf.pages):
            tables = page.extract_tables()

            for i, table in enumerate(tables):
                if table and len(table) > 1:
                    df = pd.DataFrame(table[1:], columns=table[0])
                    excel_file = output_dir / f"table_p{page_num+1}_t{i+1}.xlsx"
                    df.to_excel(excel_file, index=False)
                    results['tables'].append(str(excel_file))

    return results
```

## Best Practices

1. **Test Table Settings**: Experiment with different strategies for optimal results
2. **Visual Debugging**: Use `to_image()` to debug extraction issues
3. **Validate Extractions**: Always check that extracted tables make sense
4. **Handle Errors**: PDF structure varies, always use try-except
5. **Memory Management**: Close PDFs or use context managers
6. **Combine Tools**: Use pdfplumber for tables, pypdf for manipulation

## Common Issues and Solutions

### Empty Tables

```python
# Problem: Tables extracted but empty
# Solution: Adjust detection strategies

table_settings = {
    "vertical_strategy": "text",  # Try "text" instead of "lines"
    "horizontal_strategy": "text",
}
```

### Merged Cells

```python
# Problem: Merged cells not handled correctly
# Solution: Post-process with pandas

df = df.fillna(method='ffill')  # Forward fill
```

### Rotated Text

```python
# Problem: Text at different angles
# Solution: Extract chars and group by angle

chars = page.chars
for angle in set(c['angle'] for c in chars):
    angled_text = [c for c in chars if c['angle'] == angle]
```

## Resources

- Repository: https://github.com/jsvine/pdfplumber
- Documentation: https://github.com/jsvine/pdfplumber#table-extraction-settings
- Examples: https://github.com/jsvine/pdfplumber/tree/stable/examples
