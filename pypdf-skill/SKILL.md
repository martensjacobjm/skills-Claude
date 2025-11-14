---
name: pypdf-skill
description: Pure Python PDF manipulation library for merging, splitting, rotating, and extracting text from PDFs. Use when performing basic PDF operations, preprocessing large PDFs before scraping, or manipulating PDF structure. Complements pdfplumber (use pypdf for manipulation, pdfplumber for extraction). Essential for Skill Seekers PDF preprocessing.
---

# pypdf Skill

## Overview

pypdf is a pure Python library for PDF manipulation including split, merge, crop, and rotate operations without C dependencies.

## Why pypdf?

- **Pure Python**: No C dependencies
- **Fast**: Faster than pdfplumber for simple text extraction
- **Manipulation**: Merge, split, rotate, crop PDFs
- **Lightweight**: Minimal footprint
- **Complements pdfplumber**: Use together for best results

## Installation

```bash
pip install pypdf
```

## Quick Start

```python
from pypdf import PdfReader, PdfWriter

# Read PDF
reader = PdfReader("document.pdf")
print(f"Pages: {len(reader.pages)}")

# Extract text
text = ""
for page in reader.pages:
    text += page.extract_text()
```

## Merge PDFs

```python
from pypdf import PdfWriter, PdfReader

writer = PdfWriter()

for pdf_file in ["doc1.pdf", "doc2.pdf", "doc3.pdf"]:
    reader = PdfReader(pdf_file)
    for page in reader.pages:
        writer.add_page(page)

with open("merged.pdf", "wb") as output:
    writer.write(output)
```

## Split PDF

```python
from pypdf import PdfReader, PdfWriter

reader = PdfReader("input.pdf")

for i, page in enumerate(reader.pages):
    writer = PdfWriter()
    writer.add_page(page)
    with open(f"page_{i+1}.pdf", "wb") as output:
        writer.write(output)
```

## Rotate Pages

```python
from pypdf import PdfReader, PdfWriter

reader = PdfReader("input.pdf")
writer = PdfWriter()

page = reader.pages[0]
page.rotate(90)  # Rotate 90 degrees
writer.add_page(page)

with open("rotated.pdf", "wb") as output:
    writer.write(output)
```

## Skill Seeker Integration

```python
from pypdf import PdfReader, PdfWriter
from pathlib import Path

def preprocess_large_pdf(pdf_path: str, output_dir: Path) -> List[str]:
    """
    Split large PDF into chunks for easier processing.
    Use before pdfplumber extraction in Skill Seekers.
    """
    reader = PdfReader(pdf_path)
    output_dir.mkdir(exist_ok=True)

    chunk_size = 10  # Pages per chunk
    chunks = []

    for i in range(0, len(reader.pages), chunk_size):
        writer = PdfWriter()

        for page_num in range(i, min(i + chunk_size, len(reader.pages))):
            writer.add_page(reader.pages[page_num])

        chunk_path = output_dir / f"chunk_{i//chunk_size + 1}.pdf"
        with open(chunk_path, "wb") as output:
            writer.write(output)

        chunks.append(str(chunk_path))

    return chunks
```

## Resources

- Repository: https://github.com/py-pdf/pypdf
- Documentation: https://pypdf.readthedocs.io/
