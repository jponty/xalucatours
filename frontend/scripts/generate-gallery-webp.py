"""Generate WebP delivery copies of the committed gallery JPEGs; keep originals."""

import argparse
import io
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "frontend/public"
WEBPS = PUBLIC / "gallery-photos/webp"
MANIFEST = ROOT / "frontend/src/lib/galleryWebpManifest.json"


def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ref", default="HEAD")
    args = parser.parse_args()
    paths = git("ls-tree", "-r", "--name-only", "-z", args.ref, "frontend/public/gallery-photos").decode().split("\0")
    originals = [p for p in paths if Path(p).suffix.lower() in (".jpg", ".jpeg")]
    manifest = {}
    source_bytes = webp_bytes = 0
    WEBPS.mkdir(parents=True, exist_ok=True)

    for path in originals:
        original = ROOT / path
        data = git("show", f"{args.ref}:{path}")
        if original.read_bytes() != data:
            raise SystemExit(f"Working copy differs from {args.ref}: {path}")
        target = WEBPS / f"{original.stem}.webp"
        if target.relative_to(PUBLIC).as_posix() in manifest.values():
            raise SystemExit(f"Duplicate WebP target: {target.name}")
        out = io.BytesIO()
        with Image.open(io.BytesIO(data)) as decoded:
            image = ImageOps.exif_transpose(decoded).convert("RGB")
            options = {"icc_profile": image.info["icc_profile"]} if image.info.get("icc_profile") else {}
            image.save(out, "WEBP", quality=80, method=4, **options)
        if len(out.getbuffer()) >= len(data):
            raise SystemExit(f"WebP is not smaller: {target.name}")
        target.write_bytes(out.getvalue())
        manifest[original.relative_to(PUBLIC).as_posix()] = target.relative_to(PUBLIC).as_posix()
        source_bytes += len(data)
        webp_bytes += len(out.getbuffer())

    MANIFEST.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(f"{len(manifest)} WebP copies: {source_bytes:,} original bytes → {webp_bytes:,} delivery bytes")


if __name__ == "__main__":
    main()
