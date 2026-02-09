# 🔷 CubeMatrix

3D architecture visualizations using React Three Fiber. Objects assemble from scattered positions into layered structures.

---

## 🎯 Interview Prompts

Answer these to generate your 3D animation:

### 1. Title
What does this show?
> Example: "Kubernetes Cluster Architecture"

### 2. Objects
List 3D components:

| Field | Description |
|-------|-------------|
| `id` | Unique identifier |
| `geometry` | box / cylinder / sphere |
| `position` | x, y, z coordinates |
| `scale` | width, height, depth |
| `color` | Hex color |
| `opacity` | 0-1 (optional, for wireframes) |
| `wireframe` | true for wireframes |

> Example: node1, box, -2,0,0, 1.8,1,1.8, #3b82f6

### 3. Camera
| Field | Description |
|-------|-------------|
| `initial` | x, y, z position |
| `lookAt` | x, y, z to look at |
| `orbit` | true for rotation |

### 4. Reveal Style
How objects appear?
- `assemble` — fly in from scattered
- `explode` — move apart from center
- `static` — already in place

### 5. Duration
Seconds?
> Example: 6

---

## 📤 Output

```json
{
  "title": "Kubernetes Cluster Architecture",
  "objects": [
    { "id": "cluster", "geometry": "box", "position": [0,0,0], "scale": [6,4,3], "color": "#1e293b", "opacity": 0.15, "wireframe": true },
    { "id": "node1", "geometry": "box", "position": [-2,0,0], "scale": [1.8,1,1.8], "color": "#3b82f6" },
    { "id": "node2", "geometry": "box", "position": [0,0,0], "scale": [1.8,1,1.8], "color": "#3b82f6" },
    { "id": "node3", "geometry": "box", "position": [2,0,0], "scale": [1.8,1,1.8], "color": "#3b82f6" },
    { "id": "cache", "geometry": "box", "position": [0,1.2,0], "scale": [1,0.4,1], "color": "#8b5cf6" }
  ],
  "camera": { "initial": [6,4,6], "lookAt": [0,0,0], "orbit": true },
  "revealStyle": "assemble",
  "durationInFrames": 180
}
```

---

## 🎨 Design Tokens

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

---

## ⏱️ Timing

- Object stagger: 10 frames each
- Camera orbit: 0.003 rad/frame
- Total: 3-8 seconds typical

---

## 🏃 Example

See: `examples/01-cube-matrix-3d/`
