# 📊 MetricPulse

Animated charts: bars grow, lines draw, pies segment.

## 🎯 Interview

**1. Title**
Chart title?
> Example: "Request Latency by Region"

**2. Chart Type**
- bar / line / pie / area / comparison

**3. Data Points**
List (label, value, unit?):

> Example: US East, 45, ms

**4. Animation**
- `stagger` — sequential reveal
- `simultaneous` — all at once
- `left-to-right` — progressive

**5. Duration**
Seconds (default: 4)?

---

## 📤 Output

```json
{
  "title": "Request Latency by Region",
  "chartType": "bar",
  "data": [
    { "label": "US East", "value": 45 },
    { "label": "US West", "value": 62 },
    { "label": "EU West", "value": 89 },
    { "label": "Asia Pacific", "value": 124 }
  ],
  "unit": "ms",
  "showValues": true,
  "animationStyle": "stagger",
  "durationInFrames": 120
}
```

---

## 🎨 Palette

```typescript
const PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
```

## ⏱️ Timing

- Bar stagger: 5 frames
- Line draw: 60 frames total
- Pie segments: 8 frames each
