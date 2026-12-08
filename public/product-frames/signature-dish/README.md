# Restaurant rotation frames

The current 60-frame WebP sequence was extracted at evenly spaced points from Pexels video [“Spinning cake stand with cakes”](https://www.pexels.com/video/spinning-cake-stand-with-cakes-9784049/) by cottonbro studio. Pexels lists the video under its free license; the source clip is adapted into scroll-scrubbable frames for this demo.

The renderer maps the restaurant page's scroll progress to the ordered `frames` list. It does not autoplay. `frame-0001.webp` is also used as the static fallback, and `mobileFrames` is empty so the same sequence scales responsively.

To replace the sequence, provide at least 30 unique frames of the same rotating food subject, named `frame-0001.webp`, `frame-0002.webp`, and so on. List every path in `manifest.json` in movement order. An optional `mobileFrames` list must have the same number of frames and matching movement order; paths are relative to this directory.
