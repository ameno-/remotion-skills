# 📝 CaptionFlow

Subtitle overlays for narration, headings, and key terms.

## 🎯 Interview

**1. Total Duration**
How long is the video? (seconds)

**2. Segments**
List each subtitle:

| Field | Description |
|-------|-------------|
| text | Subtitle text |
| style | narration / heading / callout / definition |
| position | bottom / top / center |
| highlight | Words to highlight (comma-separated) |

> Example: text="The user submits credentials", style=heading, position=bottom

---

## 📤 Output

```json
{
  "segments": [
    { "text": "Authentication Flow", "startFrame": 0, "endFrame": 60, "style": "heading", "position": "center" },
    { "text": "The user submits credentials to the API Gateway", "startFrame": 60, "endFrame": 180, "style": "narration", "position": "bottom" },
    { "text": "JWT tokens are used", "startFrame": 180, "endFrame": 300, "style": "definition", "position": "bottom", "highlight": ["JWT"] }
  ],
  "fontSize": 32,
  "maxWidth": 80
}
```

---

## 🎨 Styles

```typescript
const STYLES = {
  heading: { size: 48, weight: 700, shadow: true },
  narration: { size: 32, bg: 'rgba(0,0,0,0.7)' },
  callout: { color: '#fbbf24', borderLeft: true },
  definition: { color: '#a5f3fc', italic: true },
};
```

## ⏱️ Timing

- Fade in/out: 8 frames
- Min duration: 45 frames (1.5s)
