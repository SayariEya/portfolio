from pathlib import Path
from io import BytesIO

buf = BytesIO()
positions = []

def write_object(obj_num: int, content: bytes) -> None:
    positions.append(buf.tell())
    buf.write(f"{obj_num} 0 obj\n".encode("ascii"))
    buf.write(content)
    buf.write(b"\nendobj\n")

write_object(1, b"<< /Type /Catalog /Pages 2 0 R >>")
write_object(2, b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
stream = b"BT\n/F1 24 Tf\n100 700 Td\n(Placeholder CV) Tj\nET"
write_object(4, b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream")
write_object(3, b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>")
write_object(5, b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")

header = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n"
out = BytesIO()
out.write(header)
out.write(buf.getvalue())
xref_start = out.tell()
out.write(b"xref\n0 %d\n" % (len(positions) + 1))
out.write(b"0000000000 65535 f \n")
for pos in positions:
    out.write(b"%010d 00000 n \n" % (pos + len(header)))
out.write(b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%EOF\n" % (len(positions) + 1, xref_start))

Path("cv.pdf").write_bytes(out.getvalue())
print("created cv.pdf", Path("cv.pdf").stat().st_size)
