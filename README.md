# Interactive Mascot Chatbot Widget

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-OPEN%20NOW-00D9FF?style=for-the-badge&logo=githubpages&logoColor=white)](https://mustafa-z3hir.github.io/maskot-chatbot/)


A zero-dependency, drop-in animated **2D vector mascot chatbot widget** built with Vanilla JavaScript, HTML5 Canvas, and modular SVG sprites. Embeds into any website with a single `<script>` tag.

## Features
- **Single-Line Embed:** Drop `<script src="maskot-widget.js"></script>` before `</body>` without touching existing styles.
- **Modular 13-Part Animation Rig:** Independent head, eyes, shock expression, torso, arms, walking/sitting legs, and thinking pose.
- **Lightweight & Self-Contained:** Pure inline SVG vector sprites (~30 KB total), zero external image dependencies.
- **Easy Branding & API Hook:** Customize assistant name, quick-action buttons, colors, or connect to any LLM/backend endpoint.

## Quick Start
```html
<!-- Add right before </body> -->
<script src="maskot-widget.js"></script>
```
Or open `index.html` directly in your browser to test the standalone demo.

## Customizing the Mascot Character

The mascot is split into **13 modular sprite parts** (`maskot-sprites.js`, `maskot-widget.js`, `index.html`):

| Sprite Key | Description | Recommended Size (`w × h`) |
| :--- | :--- | :---: |
| `head` / `headBack` | Front & back head | `256 × 220` |
| `eyes` / `shock` | Normal eyes & surprised face | `157 × 73` / `129 × 84` |
| `torso` / `torsoBack` | Front & back body | `132 × 146` |
| `armL` / `armR` | Left & right arms | `166 × 126` / `176 × 126` |
| `legL` / `legR` | Walking legs | `89 × 248` / `99 × 248` |
| `sitLegL` / `sitLegR` | Sitting legs | `70 × 143` / `71 × 155` |
| `thinkArm` | Thinking pose arm | `79 × 109` |

Replace the `"src"` field of any part with your own transparent `.png`/`.svg` path or Base64 data URI (`data:image/svg+xml;base64,...`) while keeping the `w × h` aspect ratio so joint pivots (`px`, `py`) stay aligned.

## Türkçe Özet
Herhangi bir web sitesine tek `<script>` satırıyla eklenebilen, 13 parçalı modüler SVG maskot animasyonlu sohbet widget'ı. Yukarıdaki tablodaki parça boyutlarına uygun kendi `.png`/`.svg` görsellerinizi `"src"` alanına yazarak maskotu kolayca değiştirebilirsiniz.

## License
MIT
