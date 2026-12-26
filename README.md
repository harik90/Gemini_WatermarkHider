# Gemini Watermark Remover

[![Live demo](https://img.shields.io/badge/demo-live-f9a47f)](https://harik90.github.io/Gemini_WatermarkHider/)
[![GitHub stars](https://img.shields.io/github/stars/harik90/Gemini_WatermarkHider?style=social)](https://github.com/harik90/Gemini_WatermarkHider)

A clean, 100% client-side static web utility to remove Google Gemini and Veo visible watermarks from images and videos locally in your browser—with zero server uploads.

> If this tool saves you time, consider [starring the repository](https://github.com/harik90/Gemini_WatermarkHider) ⭐

## Usage

- Open `index.html` directly in your browser (works offline via `file://`), or serve the directory over HTTP:
  ```bash
  python -m http.server 8080
  ```
- Upload, drag & drop, or paste (`Ctrl+V`) an image, or switch to **Video Remover** to clean a video locally.
- Auto-detection locates the watermark and estimates strength; fine-tune with the live zoomed Original/Cleaned previews and sliders before exporting.
