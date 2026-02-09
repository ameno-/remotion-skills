# 🧠 MindSync

Concept-to-analogy mappings. Abstract → familiar with visual connection.

## 🎯 Interview

**1. Concept**
Technical concept name?
> Example: "Object-Oriented Programming"

**2. Analogy**
Real-world metaphor?
> Example: "Factory Blueprint"

**3. Mappings**
List pairs (technical → analogy):

> Example: Class → 🏭 Factory Blueprint
> Example: Instance → 🚗 Built Car
> Example: Method → 🔧 Car Function

**4. Narrative**
Phases to highlight each mapping:

> text="A class is the blueprint", highlight=0

**5. Style**
- `split-screen` — side by side
- `morph` — transform between
- `side-by-side` — adjacent columns
- `overlay` — transparency

**6. Duration**
Total seconds?

---

## 📤 Output

```json
{
  "concept": "Object-Oriented Programming",
  "metaphor": "Factory Blueprint",
  "mappings": [
    { "technical": "Class", "analogy": "🏭 Factory Blueprint", "color": "#3b82f6" },
    { "technical": "Instance", "analogy": "🚗 Built Car", "color": "#10b981" },
    { "technical": "Method", "analogy": "🔧 Car Function", "color": "#f59e0b" }
  ],
  "narrative": [
    { "text": "A class is the blueprint", "highlightMapping": 0, "durationFrames": 90 },
    { "text": "An instance is the actual object", "highlightMapping": 1, "durationFrames": 90 }
  ],
  "visualStyle": "split-screen"
}
```

---

## ⏱️ Timing

- Phase transitions: 8 frames
- Min per phase: 90 frames (3s)
