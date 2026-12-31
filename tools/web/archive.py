"""Assemble the approved web files, then compare every member before replacing the ZIP."""
import hashlib
import json
from pathlib import Path
import re
import sys
import tempfile
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


def check(archive, files):
    with ZipFile(archive) as bundle:
        names = [item.filename for item in bundle.infolist() if not item.is_dir()]
        if sorted(names) != sorted(files):
            raise ValueError("ZIP file list does not match the web build")
        for name, path in files.items():
            if bundle.read(name) != path.read_bytes():
                raise ValueError(f"ZIP content mismatch in {name}")


def publish(target, files):
    with tempfile.TemporaryDirectory(dir=target.parent) as temp:
        candidate = Path(temp) / target.name
        with ZipFile(candidate, "x") as bundle:
            for name, path in files.items():
                # Stable timestamps, order and permissions across rebuilds.
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                bundle.writestr(entry, path.read_bytes(), ZIP_DEFLATED, compresslevel=6)
        check(candidate, files)
        candidate.replace(target)


def main():
    plan = json.load(sys.stdin)
    version = plan["version"].split("-")[0]
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise ValueError("Unexpected version in scripts/manifest.json")
    dist = Path(__file__).resolve().parents[2] / "dist"
    target = dist / f"ximata-web-{version}.zip"
    files = {}
    for item in plan["files"]:
        name = "game/" + item
        if item != "index.html" and not re.fullmatch(r"assets/[\w/-]+\.(js|svg|mp3|webp|mp4)", item):
            raise ValueError(f"Unexpected web asset {item}")
        files[name] = dist / name
    if sys.argv[1:] == ["--check"]:
        check(target, files)
    else:
        publish(target, files)
    digest = hashlib.sha256()
    with target.open("rb") as src:
        for chunk in iter(lambda: src.read(1024 * 1024), b""):
            digest.update(chunk)
    print(target.name, len(files), "files", target.stat().st_size, "bytes")
    print("SHA-256", digest.hexdigest())


if __name__ == "__main__":
    main()
