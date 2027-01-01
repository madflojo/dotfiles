"""Exercise PowerPoint conversion through the installed script's CLI."""

import base64
from io import BytesIO
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

from pptx import Presentation
from pptx.util import Inches


EXTRACTOR = Path(__file__).resolve().parents[1] / "scripts" / "extract-pptx.py"
IMAGE = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB"
    "/6XgN0kAAAAASUVORK5CYII="
)


class ExtractPowerPointTest(unittest.TestCase):
    def setUp(self):
        work = TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.directory = Path(work.name)
        self.deck = Presentation()
        self.slide = self.deck.slides.add_slide(self.deck.slide_layouts[5])
        self.slide.shapes.title.text = "Report"

    def text_box(self, shapes, text):
        box = shapes.add_textbox(Inches(1), Inches(1), Inches(2), Inches(1))
        box.text = text

    def extract(self):
        source = self.directory / "report.pptx"
        self.deck.save(source)
        subprocess.run(
            [sys.executable, str(EXTRACTOR), str(source), str(self.directory)],
            check=True,
            capture_output=True,
            text=True,
        )
        return json.loads((self.directory / "extracted-slides.json").read_text())[0]

    def test_nested_group_preserves_text_images_and_order(self):
        self.text_box(self.slide.shapes, "Before")
        group = self.slide.shapes.add_group_shape()
        self.text_box(group.shapes, "Grouped")
        nested = group.shapes.add_group_shape()
        self.text_box(nested.shapes, "Nested")
        nested.shapes.add_picture(BytesIO(IMAGE), Inches(1), Inches(1))
        self.text_box(self.slide.shapes, "After")

        result = self.extract()

        self.assertEqual(result["title"], "Report")
        self.assertEqual(
            result["content"],
            [{"type": "text", "content": text}
             for text in ("Before", "Grouped", "Nested", "After")],
        )
        self.assertEqual(len(result["images"]), 1)
        image = result["images"][0]
        self.assertEqual(image["path"], "assets/slide1_img1.png")
        self.assertEqual((self.directory / image["path"]).read_bytes(), IMAGE)

    def test_tables_preserve_visible_text_in_row_order(self):
        table = self.slide.shapes.add_table(
            2, 3, Inches(1), Inches(1), Inches(6), Inches(2)
        ).table
        table.cell(0, 0).merge(table.cell(0, 1))
        table.cell(0, 0).text = "Heading"
        table.cell(0, 2).text = "Status"
        table.cell(1, 0).text = "Example"
        table.cell(1, 2).text = "Ready\nFor review"

        result = self.extract()

        self.assertEqual(
            result["content"],
            [{"type": "text", "content": text}
             for text in ("Heading", "Status", "Example", "Ready\nFor review")],
        )
