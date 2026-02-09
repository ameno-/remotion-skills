# Subtitles Animation Skill

Renders timed text overlays that narrate or annotate documentation content. Supports word-level highlighting, section headers, and key-term emphasis. This is a composable layer — it overlays on top of other scene skills.

## Trigger Conditions
- Always present as a layer on top of other animations
- Narration text extracted from documentation
- Section titles and transitions
- Key term definitions and callouts

## Required Props

```typescript
interface SubtitlesProps {
  segments: Array<{
    text: string;
    startFrame: number;
    endFrame: number;
    style: 'narration' | 'heading' | 'callout' | 'definition';
    highlightWords?: Array<{ word: string; color: string }>;
    position: 'bottom' | 'top' | 'center';
  }>;
  fontSize: number;       // default: 32
  maxWidth: number;       // percentage of screen width (default: 80)
  durationInFrames: number;
}
```

## Remotion Implementation Pattern

```tsx
const SubtitlesOverlay: React.FC<SubtitlesProps> = ({ segments, fontSize = 32, maxWidth = 80 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  
  const activeSegment = segments.find(s => frame >= s.startFrame && frame <= s.endFrame);
  if (!activeSegment) return null;
  
  const localFrame = frame - activeSegment.startFrame;
  const duration = activeSegment.endFrame - activeSegment.startFrame;
  
  // Fade in first 8 frames, fade out last 8 frames
  const opacity = interpolate(localFrame, [0, 8, duration - 8, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  
  const positionMap = {
    bottom: { bottom: 60 },
    top: { top: 60 },
    center: { top: '50%', transform: 'translateY(-50%)' },
  };
  
  const styleMap = {
    narration: { 
      fontSize, color: '#e2e8f0', fontWeight: 400, 
      background: 'rgba(0,0,0,0.7)', padding: '12px 24px', borderRadius: 8 
    },
    heading: { 
      fontSize: fontSize * 1.5, color: '#f8fafc', fontWeight: 700, 
      textShadow: '0 2px 20px rgba(0,0,0,0.8)' 
    },
    callout: { 
      fontSize: fontSize * 0.9, color: '#fbbf24', fontWeight: 500, 
      borderLeft: '3px solid #fbbf24', paddingLeft: 16 
    },
    definition: { 
      fontSize, color: '#a5f3fc', fontStyle: 'italic',
      background: 'rgba(6,182,212,0.1)', padding: '8px 20px', borderRadius: 6 
    },
  };
  
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0,
      display: 'flex', justifyContent: 'center',
      opacity,
      ...positionMap[activeSegment.position],
    }}>
      <div style={{ maxWidth: `${maxWidth}%`, ...styleMap[activeSegment.style] }}>
        {renderHighlightedText(activeSegment.text, activeSegment.highlightWords)}
      </div>
    </div>
  );
};
```

## Visual Standards
- Narration: Semi-transparent dark background, white text, bottom-positioned
- Headings: Large bold text, center-positioned, no background (text shadow only)
- Callouts: Yellow accent with left border, positioned contextually
- Definitions: Cyan/teal italic, subtle tinted background
- Font: System sans-serif, never monospace for narration
- Max 2 lines per segment for readability

## Timing
- Fade in: 8 frames (0.27s at 30fps)
- Fade out: 8 frames
- Minimum segment duration: 45 frames (1.5s) for readability
- Reading speed: ~150 words per minute equivalent
- Gap between segments: Minimum 6 frames

## Accuracy Requirements
- Text must faithfully represent documentation content
- Technical terms must be spelled exactly as in source
- Highlighted words must be actual key terms, not decorative

---

## Interview Prompts

Answer these questions to generate your subtitle overlay:

**1. Total Duration**
How long is the video this overlays (in seconds)?
> Example: 60

**2. Segments**
List each subtitle segment:

For each segment provide:
- text: The subtitle text
- style: narration | heading | callout | definition
- position: bottom | top | center (default: bottom)
- highlight: Words to highlight, comma-separated (optional)

> Example 1: text="The authentication flow begins with the client", style=heading
> Example 2: text="First, the user submits their credentials to the API Gateway", style=narration
> Example 3: text="JWT tokens are used for stateless authentication", style=definition, highlight=JWT
> Example 4: text="Pro tip: Always validate tokens on every request", style=callout

**3. Font Size (Optional)**
Override default font size (32px), or leave blank for default.

**4. Max Width (Optional)**
Override default max width (80%), or leave blank for default.

---

## Output

Your answered prompts will be converted to:

```json
{
  "segments": [
    {
      "text": "The authentication flow begins with the client",
      "startFrame": 0,
      "endFrame": 60,
      "style": "heading",
      "position": "center"
    },
    {
      "text": "First, the user submits their credentials to the API Gateway",
      "startFrame": 60,
      "endFrame": 180,
      "style": "narration",
      "position": "bottom"
    },
    {
      "text": "JWT tokens are used for stateless authentication",
      "startFrame": 180,
      "endFrame": 300,
      "style": "definition",
      "position": "bottom",
      "highlightWords": [{ "word": "JWT", "color": "#06b6d4" }]
    },
    {
      "text": "Pro tip: Always validate tokens on every request",
      "startFrame": 300,
      "endFrame": 420,
      "style": "callout",
      "position": "bottom"
    }
  ],
  "fontSize": 32,
  "maxWidth": 80,
  "durationInFrames": 1800
}
```
