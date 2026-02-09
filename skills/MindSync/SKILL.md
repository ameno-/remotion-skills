# Mental Model Animation Skill

Renders abstract metaphor animations that make complex concepts intuitive. Maps technical concepts to familiar real-world analogies with visual representations. The metaphor must genuinely illuminate the concept — not just decorate it.

## Trigger Conditions
- Documentation explains abstract concepts (OOP, event loops, caching, etc.)
- Complex patterns that benefit from analogy
- Concepts with "like a...", "think of it as...", "similar to..."
- Design patterns, architectural concepts, algorithmic ideas
- Concepts where visual metaphor aids comprehension over pure diagram

## Required Props

```typescript
interface MentalModelProps {
  concept: string;             // The technical concept
  metaphor: string;            // The real-world analogy
  mappings: Array<{
    technical: string;         // Technical term
    analogy: string;           // Real-world equivalent
    color: string;
    icon?: string;             // Emoji or icon identifier
  }>;
  narrative: Array<{
    text: string;              // Narration for this phase
    highlightMapping: number;  // Index into mappings to highlight
    durationFrames: number;
  }>;
  visualStyle: 'split-screen' | 'morph' | 'side-by-side' | 'overlay';
  durationInFrames: number;
}
```

## Remotion Implementation Pattern

```tsx
const MentalModelScene: React.FC<MentalModelProps> = ({ mappings, narrative, visualStyle }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  
  // Determine which narrative phase we're in
  let cumulativeFrame = 0;
  let activeNarrative = narrative[0];
  for (const n of narrative) {
    if (frame >= cumulativeFrame && frame < cumulativeFrame + n.durationFrames) {
      activeNarrative = n;
      break;
    }
    cumulativeFrame += n.durationFrames;
  }
  
  const highlightedMapping = activeNarrative.highlightMapping;
  
  return (
    <div style={{ width, height, display: 'flex', background: '#0f172a' }}>
      {/* Left: Technical concept */}
      <div style={{ flex: 1, padding: 40 }}>
        <h3 style={{ color: '#94a3b8', fontSize: 14, textTransform: 'uppercase' }}>Concept</h3>
        {mappings.map((m, i) => {
          const isActive = i === highlightedMapping;
          return (
            <div key={i} style={{
              padding: 16, margin: 8, borderRadius: 8,
              background: isActive ? `${m.color}22` : '#1e293b',
              border: isActive ? `2px solid ${m.color}` : '2px solid transparent',
            }}>
              <span style={{ color: m.color, fontFamily: 'monospace' }}>{m.technical}</span>
            </div>
          );
        })}
      </div>
      
      {/* Center: Connection lines */}
      <svg width={40} height={height}>
        {/* Animated connection lines between left and right */}
      </svg>
      
      {/* Right: Metaphor */}
      <div style={{ flex: 1, padding: 40 }}>
        <h3 style={{ color: '#94a3b8', fontSize: 14, textTransform: 'uppercase' }}>Analogy</h3>
        {mappings.map((m, i) => {
          const isActive = i === highlightedMapping;
          return (
            <div key={i} style={{
              padding: 16, margin: 8, borderRadius: 8,
              background: isActive ? `${m.color}22` : '#1e293b',
            }}>
              <span>{m.icon} </span>
              <span style={{ color: '#e2e8f0' }}>{m.analogy}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
```

## Visual Standards
- Background: #0f172a with subtle gradient
- Active items: Colored border + tinted background
- Inactive items: #1e293b background, transparent border
- Connection lines: Animated dashes linking left↔right pairs
- Section headers: Uppercase, small, muted (#94a3b8)
- Technical terms: Monospace font in accent color
- Analogy terms: Sans-serif in white
- Narration text: Bottom overlay (use Subtitles skill)

## Timing
- Phase transitions: 8-frame crossfade between narrative phases
- Highlight pulse: spring animation on active item
- Connection draw: 15 frames per connection line
- Minimum phase duration: 90 frames (3s) for reading comprehension

## Quality Requirements
- Metaphor must genuinely clarify the concept
- Mappings must be 1:1 (each technical term has exactly one analogy)
- The analogy should be familiar to a broad audience
- Do not force metaphors — if the concept is better shown as a diagram, use data-flow skill instead

---

## Interview Prompts

Answer these questions to generate your mental model animation:

**1. Technical Concept**
What abstract concept are you explaining?
> Example: Object-Oriented Programming Classes

**2. Real-World Analogy**
What familiar concept maps to it?
> Example: Factory Blueprint

**3. Mappings**
Define the 1:1 mappings between technical terms and analogies:

For each provide:
- technical: The technical term
- analogy: The real-world equivalent
- color: Hex color for highlighting
- icon: Optional emoji

> Example: Class, 🏭 Factory Blueprint, #3b82f6
> Example: Instance, 🚗 Built Car, #10b981
> Example: Method, 🔧 Car Function, #f59e0b
> Example: Property, 🎨 Car Feature, #ef4444
> Example: Inheritance, 🧬 Model Variant, #8b5cf6

**4. Narrative Phases**
For each phase, describe what to highlight:

For each provide:
- text: Narration for this phase
- mappingIndex: Which mapping to highlight (0-based)

> Example 1: "A Class is like a factory blueprint — it defines structure but isn't a real object yet.", mappingIndex=0
> Example 2: "When you instantiate a class, you build a real car from the blueprint.", mappingIndex=1
> Example 3: "Methods are the functions your car can perform — accelerate, brake, turn.", mappingIndex=2

**5. Visual Style**
How should the visualization be arranged?
- split-screen: Side by side comparison
- morph: Elements transform between states
- side-by-side: Adjacent columns
- overlay: Overlaid with transparency

> Example: split-screen

**6. Duration**
Total animation duration (in seconds)?
> Example: 10

---

## Output

Your answered prompts will be converted to:

```json
{
  "concept": "Object-Oriented Programming Classes",
  "metaphor": "Factory Blueprint",
  "mappings": [
    { "technical": "Class", "analogy": "🏭 Factory Blueprint", "color": "#3b82f6" },
    { "technical": "Instance", "analogy": "🚗 Built Car", "color": "#10b981" },
    { "technical": "Method", "analogy": "🔧 Car Function", "color": "#f59e0b" },
    { "technical": "Property", "analogy": "🎨 Car Feature", "color": "#ef4444" },
    { "technical": "Inheritance", "analogy": "🧬 Model Variant", "color": "#8b5cf6" }
  ],
  "narrative": [
    { "text": "A Class is like a factory blueprint — it defines structure but isn't a real object yet.", "highlightMapping": 0, "durationFrames": 120 },
    { "text": "When you instantiate a class, you build a real car from the blueprint.", "highlightMapping": 1, "durationFrames": 120 },
    { "text": "Methods are the functions your car can perform — accelerate, brake, turn.", "highlightMapping": 2, "durationFrames": 90 }
  ],
  "visualStyle": "split-screen",
  "durationInFrames": 330
}
```
