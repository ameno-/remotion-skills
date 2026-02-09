# 🕸️ Synapse

Animated architecture diagrams & data flow visualizations. Nodes cascade in, edges draw, data packets pulse along paths.

## 🎯 Interview

**1. Title**
What does this diagram show?
> Example: "Full Stack Request Flow"

**2. Nodes**
List each component (id, label, type, x, y):

| type | Options |
|------|---------|
| id | Unique name (e.g., "client", "api") |
| label | Display text |
| type | client / api / service / database / cache / queue |
| x, y | Position on 0-100 grid |

> Example: client, 🖥️ Client, client, 8, 45

**3. Edges**
Define connections (from→to, optional label):

> Example: client→api-gateway, HTTPS

**4. Animation Style**
- `sequential` — cascade left to right
- `parallel` — all at once
- `pulse` — emphasize data flow

**5. Duration**
Seconds (default: 6)?

---

## 📤 Output

```json
{
  "title": "Full Stack Request Flow",
  "nodes": [
    { "id": "client", "label": "Client", "type": "client", "x": 8, "y": 45, "color": "#8b5cf6" },
    { "id": "gateway", "label": "API Gateway", "type": "api", "x": 22, "y": 45, "color": "#ef4444" },
    { "id": "app", "label": "App Server", "type": "service", "x": 38, "y": 45, "color": "#3b82f6" },
    { "id": "db", "label": "PostgreSQL", "type": "database", "x": 58, "y": 45, "color": "#10b981" }
  ],
  "edges": [
    { "from": "client", "to": "gateway" },
    { "from": "gateway", "to": "app" },
    { "from": "app", "to": "db" }
  ],
  "animationStyle": "sequential",
  "durationInFrames": 180
}
```

Copy this JSON into your Remotion component.

---

## 🎨 Tokens

```typescript
const COLORS = {
  bg: '#0a0a0f',
  client: '#8b5cf6',
  api: '#ef4444',
  service: '#3b82f6',
  database: '#10b981',
  cache: '#06b6d4',
  edge: '#334155',
  text: '#f8fafc',
};
```

## ⏱️ Timing

- Node entry: 12 frames stagger
- Edge draw: 20 frames
- Packet pulse: loops after edges
