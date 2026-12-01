"""
pptx_to_md.py - turn lecture slides (.pptx) into Markdown the RAG can read.

rag.py reads .md / .txt / .pdf, not PowerPoint. This writes one "## Slide N: <title>" section per
slide (plus the speaker notes, when there are any), so every chunk knows which slide it came from.
Only the Python standard library is used (a .pptx file is a zip of XML files).

    python scripts/pptx_to_md.py "path/to/Chap06-Classification.pptx" ...   -> data/lectures/*.md
    python scripts/pptx_to_md.py path/to/folder                             (every .pptx in it)
"""
import html
import re
import sys
import zipfile
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "lectures"
PARAGRAPH = re.compile(r"<a:p\b.*?</a:p>", re.S)
RUN_TEXT = re.compile(r"<a:t>(.*?)</a:t>", re.S)
SHAPE = re.compile(r"<p:sp\b.*?</p:sp>", re.S)


def _paragraphs(xml):
    """The text of every paragraph in one slide XML, in order, empty ones left out."""
    out = []
    for p in PARAGRAPH.findall(xml):
        text = html.unescape("".join(RUN_TEXT.findall(p))).strip()
        text = re.sub(r"\s+", " ", text)
        if text:
            out.append(text)
    return out


def _title(xml):
    """The slide title: the text of the shape whose placeholder type is title / ctrTitle."""
    for shape in SHAPE.findall(xml):
        if re.search(r'<p:ph[^>]*type="(?:title|ctrTitle)"', shape):
            return " ".join(_paragraphs(shape))
    return ""


def slides(path):
    """[(number, title, [lines], [note lines]), ...] for one .pptx, in slide order."""
    with zipfile.ZipFile(path) as z:
        names = [n for n in z.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", n)]
        order = _slide_order(z) or sorted(names, key=lambda n: int(re.findall(r"\d+", n)[-1]))
        result = []
        for number, name in enumerate(order, start=1):
            xml = z.read(name).decode("utf-8", "replace")
            title = _title(xml)
            lines = [line for line in _paragraphs(xml) if line != title]
            notes = []
            rels = f"ppt/slides/_rels/{Path(name).name}.rels"
            if rels in z.namelist():
                m = re.search(r'Target="\.\./notesSlides/(notesSlide\d+\.xml)"', z.read(rels).decode("utf-8", "replace"))
                if m and f"ppt/notesSlides/{m.group(1)}" in z.namelist():
                    note_xml = z.read(f"ppt/notesSlides/{m.group(1)}").decode("utf-8", "replace")
                    notes = [n for n in _paragraphs(note_xml) if not n.isdigit()]  # drop the slide number
            result.append((number, title, lines, notes))
        return result


def _slide_order(z):
    """The order the slides are shown in (presentation.xml), which can differ from the file numbers."""
    try:
        pres = z.read("ppt/presentation.xml").decode("utf-8", "replace")
        rels = z.read("ppt/_rels/presentation.xml.rels").decode("utf-8", "replace")
    except KeyError:
        return None
    targets = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="(slides/slide\d+\.xml)"', rels))
    targets.update({k: v for v, k in re.findall(r'Target="(slides/slide\d+\.xml)"[^>]*Id="(rId\d+)"', rels)})
    ids = re.findall(r'<p:sldId [^>]*r:id="(rId\d+)"', pres)
    order = [f"ppt/{targets[i]}" for i in ids if i in targets]
    return order or None


def to_markdown(path):
    """One Markdown document for a whole deck."""
    path = Path(path)
    parts = [f"# {path.stem.replace('-', ' - ')}"]
    for number, title, lines, notes in slides(path):
        if not lines and not notes and not title:
            continue  # picture-only slide: nothing searchable
        parts.append(f"\n## Slide {number}: {title or 'Untitled'}")
        parts += [f"- {line}" for line in lines]
        if notes:
            parts.append("Notes: " + " ".join(notes))
    return "\n".join(parts) + "\n"


def convert(path, out_dir=OUT):
    """Write <out_dir>/<deck name>.md and return its path."""
    out_dir.mkdir(parents=True, exist_ok=True)
    target = out_dir / (Path(path).stem + ".md")
    target.write_text(to_markdown(path), encoding="utf-8")
    return target


if __name__ == "__main__":
    inputs = []
    for arg in sys.argv[1:] or ["."]:
        p = Path(arg)
        inputs += sorted(p.glob("*.pptx")) if p.is_dir() else [p]
    for deck in inputs:
        target = convert(deck)
        print(f"{deck.name} -> {target.relative_to(OUT.parent.parent)} ({len(target.read_text(encoding='utf-8').split())} words)")
