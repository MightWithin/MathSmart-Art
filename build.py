#!/usr/bin/env python3
"""把 src/ 下的 meta + css + js 拼成一个可安装的油猴脚本 mathsmart-art.user.js"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"


def minify_css(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};,>])\s*", r"\1", css)
    return css.replace(";}", "}").strip()


def main() -> None:
    meta = (SRC / "meta.txt").read_text(encoding="utf-8").strip()
    css_files = sorted((SRC / "styles").glob("*.css"))
    css = "\n".join(p.read_text(encoding="utf-8") for p in css_files)
    notice_feature = "\n\n".join(
        (SRC / name).read_text(encoding="utf-8").rstrip()
        for name in ("old-portal.js", "site-notices.js", "notice-attachments.js", "seminars.js", "portal.js", "diagnostics.js")
    )
    js = (SRC / "main.js").read_text(encoding="utf-8")
    js = js.replace("__CSS__", json.dumps(minify_css(css), ensure_ascii=False))
    js = js.replace("__NOTICE_FEATURE__", notice_feature)

    out = ROOT / "mathsmart-art.user.js"
    out.write_text(f"{meta}\n\n{js}", encoding="utf-8")
    print(f"built {out.relative_to(ROOT)}  ({len(css_files)} css files, {out.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
