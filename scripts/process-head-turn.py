#!/usr/bin/env python3
"""
Part 1: OpenCV Head-Turn Frame Extraction & Angle Interpolation Pipeline
Usage:
  python3 scripts/process-head-turn.py --video path/to/turn.mp4 --sheet-only
  python3 scripts/process-head-turn.py --video path/to/turn.mp4 --anchors "0:270,18:315,36:0,54:45,72:90,90:135,108:180,126:225,138:270" --center-frame 0
"""

import argparse
import json
import math
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont


def measure_background_color(frame_bgr: np.ndarray) -> str:
    """Sample border corners of the first frame to measure exact background hex."""
    h, w, _ = frame_bgr.shape
    patch = 24
    corners = [
        frame_bgr[0:patch, 0:patch],
        frame_bgr[0:patch, w - patch : w],
        frame_bgr[h - patch : h, 0:patch],
        frame_bgr[h - patch : h, w - patch : w],
    ]
    samples = np.concatenate([c.reshape(-1, 3) for c in corners], axis=0)
    median_bgr = np.median(samples, axis=0).astype(int)
    b, g, r = int(median_bgr[0]), int(median_bgr[1]), int(median_bgr[2])
    return f"#{r:02X}{g:02X}{b:02X}"


def make_contact_sheets(frames: list[np.ndarray], out_dir: Path, cols: int = 6, rows: int = 4) -> None:
    """Create contact sheets of every 2nd frame (face close-ups with frame numbers)."""
    out_dir.mkdir(parents=True, exist_ok=True)
    per_sheet = cols * rows
    thumb_w, thumb_h = 240, 240

    sampled = [(idx, frames[idx]) for idx in range(0, len(frames), 2)]
    font = ImageFont.load_default()

    for sheet_idx in range(0, len(sampled), per_sheet):
        chunk = sampled[sheet_idx : sheet_idx + per_sheet]
        sheet = Image.new("RGB", (cols * thumb_w, rows * thumb_h), (12, 12, 16))
        draw = ImageDraw.Draw(sheet)

        for i, (frame_num, frame_bgr) in enumerate(chunk):
            r = i // cols
            c = i % cols
            h, w, _ = frame_bgr.shape
            side = min(h, w)
            x0 = (w - side) // 2
            y0 = max(0, int((h - side) * 0.25))
            crop = frame_bgr[y0 : y0 + side, x0 : x0 + side]
            rgb = cv2.cvtColor(crop, cv2.COLOR_BGR2RGB)
            pil_img = Image.fromarray(rgb).resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            sheet.paste(pil_img, (c * thumb_w, r * thumb_h))

            label = f"#{frame_num}"
            draw.rectangle([c * thumb_w + 6, r * thumb_h + 6, c * thumb_w + 64, r * thumb_h + 26], fill=(9, 9, 11))
            draw.text((c * thumb_w + 10, r * thumb_h + 10), label, fill=(196, 181, 253), font=font)

        sheet_path = out_dir / f"contact_sheet_{sheet_idx // per_sheet + 1:02d}.png"
        sheet.save(sheet_path)
        print(f"Saved {sheet_path}")


def shortest_angle_interp(a1: float, a2: float, t: float) -> float:
    diff = ((a2 - a1 + 180.0) % 360.0) - 180.0
    return (a1 + diff * t) % 360.0


def parse_anchors(anchor_str: str) -> list[tuple[int, float]]:
    pairs = []
    for item in anchor_str.split(","):
        frame_s, angle_s = item.strip().split(":")
        pairs.append((int(frame_s), float(angle_s) % 360.0))
    pairs.sort(key=lambda x: x[0])
    return pairs


def export_square_webp(frame_bgr: np.ndarray, out_path: Path, size: int = 720, quality: int = 86) -> None:
    h, w, _ = frame_bgr.shape
    side = min(h, w)
    x0 = (w - side) // 2
    y0 = max(0, int((h - side) * 0.2))
    crop = frame_bgr[y0 : y0 + side, x0 : x0 + side]
    rgb = cv2.cvtColor(crop, cv2.COLOR_BGR2RGB)
    Image.fromarray(rgb).resize((size, size), Image.Resampling.LANCZOS).save(out_path, "WEBP", quality=quality)


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract and index head-turn WebP frames for cursor tracking.")
    parser.add_argument("--video", type=Path, default=Path("turn.mp4"), help="Path to turn.mp4")
    parser.add_argument("--out", type=Path, default=Path("public/frames"), help="Output frames directory")
    parser.add_argument("--sheets", type=Path, default=Path("scripts/output"), help="Contact sheets directory")
    parser.add_argument("--sheet-only", action="store_true", help="Only generate contact sheets and exit")
    parser.add_argument(
        "--anchors",
        type=str,
        default="",
        help="Comma-separated frame:angle pairs (0=right, 90=down, 180=left, 270=up), e.g. 0:270,35:0,70:90,105:180,138:270",
    )
    parser.add_argument("--center-frame", type=int, default=0, help="Frame index for looking straight at camera")
    parser.add_argument("--skip", type=str, default="", help="Comma-separated frame indices to skip (e.g. blinks)")
    parser.add_argument("--size", type=int, default=720, help="Output square WebP size")
    args = parser.parse_args()

    if not args.video.exists():
        raise FileNotFoundError(f"Video not found: {args.video}")

    cap = cv2.VideoCapture(str(args.video))
    frames = []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        frames.append(frame)
    cap.release()

    if not frames:
        raise RuntimeError("No frames read from video.")

    bg_hex = measure_background_color(frames[0])
    print(f"Read {len(frames)} frames. Measured background color: {bg_hex}")

    make_contact_sheets(frames, args.sheets)
    if args.sheet_only:
        return

    args.out.mkdir(parents=True, exist_ok=True)
    skip_set = {int(s.strip()) for s in args.skip.split(",") if s.strip()}

    center_path = args.out / "center.webp"
    export_square_webp(frames[args.center_frame], center_path, size=args.size)

    if args.anchors:
        anchors = parse_anchors(args.anchors)
    else:
        # Default uniform circle interpolation starting at 270 (up) clockwise
        total = max(1, len(frames) - 1)
        anchors = [(0, 270.0), (total // 4, 0.0), (total // 2, 90.0), (3 * total // 4, 180.0), (total, 270.0)]

    exported_frames = []
    for i in range(len(anchors) - 1):
        f_start, a_start = anchors[i]
        f_end, a_end = anchors[i + 1]
        span = max(1, f_end - f_start)
        for f_idx in range(f_start, f_end):
            if f_idx in skip_set or f_idx >= len(frames):
                continue
            t = (f_idx - f_start) / span
            angle = round(shortest_angle_interp(a_start, a_end, t), 2)
            filename = f"frame_{f_idx:04d}.webp"
            export_square_webp(frames[f_idx], args.out / filename, size=args.size)
            exported_frames.append({"file": f"/frames/{filename}", "angle": angle})

    manifest = {
        "center": "/frames/center.webp",
        "backgroundColor": bg_hex,
        "frames": exported_frames,
        "spokes": [],
    }
    manifest_path = args.out / "frames.json"
    manifest_path.write_text(json.dumps(manifest, indent=2))
    print(f"Exported {len(exported_frames)} circle frames + center.webp -> {manifest_path}")


if __name__ == "__main__":
    main()
