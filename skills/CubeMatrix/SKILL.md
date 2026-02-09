# 🕸️ CubeMatrix

3D architecture visualizations with CSS transforms. Objects fly in to form layered structures.

## 🎯 Interview

**1. Title**
What does this show?
> Example: "Kubernetes Cluster Architecture"

**2. Objects**
List each 3D element:

| Field | Description |
|-------|-------------|
| id | Unique identifier |
| geometry | box / cylinder / sphere |
| position | x, y, z (0-100 scale) |
| scale | width, height, depth |
| color | Hex color |
| label | Display name (optional) |
| opacity | 0-1 for wireframes |
| wireframe | true for wireframes |

> Example: node1, box, -2,0,0, 1.8,1,1.8, #3b82f6, "Node 1"

**3. Camera**
- Position (x, y, z)
- Look at (x, y, z)
- Orbit? (true/false)

**4. Reveal Style**
- `assemble` — fly in scattered
- `explode` — move apart
- `static` — already in place

**5. Duration**
Seconds (default: 6)?

---

## 📤 Output

```json
{
  "title": "Kubernetes Cluster",
  "objects": [
    { "id": "cluster", "geometry": "box", "position": [0,0,0], "scale": [6,4,3], "color": "#1e293b", "opacity": 0.15, "wireframe": true },
    { "id": "node1", "geometry": "box", "position": [-2,0,0], "scale": [1.8,1,1.8], "color": "#3b82f6" },
    { "id": "node2", "geometry": "box", "position": [0,0,0], "scale": [1.8,1,1.8], "color": "#3b82f6" },
    { "id": "node3", "geometry": "box", "position": [2,0,0], "scale": [1.8,1,1.8], "color": "#3b82f6" }
  ],
  "camera": { "position": [6,4,6], "lookAt": [0,0,0] },
  "revealStyle": "assemble",
  "durationInFrames": 180
}
```

Copy into your Remotion component.

---

## 🎨 Tokens

```typescript
const COLORS = {
  bg: '#0a0a0f',
  cluster: '#1e293b',
  node: '#3b82f6',
  pod: '#10b981',
  cache: '#8b5cf6',
  mesh: '#06b6d4',
};
```

## ⏱️ Timing

- Object stagger: 10 frames each
- Camera orbit: 0.003 rad/frame
