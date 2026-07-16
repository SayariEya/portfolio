import fitz
from pathlib import Path

certif_dir = Path(__file__).resolve().parent.parent / 'client' / 'public' / 'certif'
output_dir = Path(__file__).resolve().parent.parent / 'client' / 'public' / 'images' / 'certif-thumbs'
output_dir.mkdir(parents=True, exist_ok=True)

for pdf_path in sorted(certif_dir.glob('*.pdf')):
    try:
        doc = fitz.open(pdf_path)
        page = doc.load_page(0)
        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        output_path = output_dir / f'{pdf_path.stem}-thumb.png'
        pix.save(str(output_path))
        print('created', output_path.name, output_path.stat().st_size)
    except Exception as exc:
        print('ERROR', pdf_path.name, exc)
