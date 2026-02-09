# Feature Highlight Animation Skill

Renders focused feature callouts with zoom, spotlight, and annotation effects. Used to draw attention to specific capabilities, API endpoints, configuration options, or features described in documentation.

## Trigger Conditions
- Documentation highlights a specific feature or capability
- API endpoint descriptions with parameters
- Configuration option explanations
- "Key features", "What's new", "Highlights" sections
- Individual feature deep-dives

## Required Props

```typescript
interface FeatureHighlightProps {
  features: Array<{
    title: string;
    description: string;
    icon?: string;           // Emoji or icon
    codeSnippet?: string;    // Optional code example
    language?: string;       // Code language for syntax highlighting
    tags?: string[];        // e.g., ["New", "Beta", "Breaking Change"]
    tagColor?: string;
  }>;
  layout: 'cards' | 'spotlight' | 'timeline' | 'grid';
  durationInFrames: number;
}
```

## Remotion Implementation Pattern

```tsx
const FeatureHighlightScene: React.FC<FeatureHighlightProps> = ({ features, layout }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  
  const framesPerFeature = Math.floor(durationInFrames / features.length);
  const activeIndex = Math.min(Math.floor(frame / framesPerFeature), features.length - 1);
  const localFrame = frame - activeIndex * framesPerFeature;
  
  return (
    <div style={{ width, height, background: '#0f172a', padding: 60 }}>
      {features.map((feature, i) => {
        const isActive = i === activeIndex;
        const isPast = i < activeIndex;
        
        const enterProgress = isActive
          ? spring({ frame: localFrame, fps, config: { damping: 80 } })
          : isPast ? 1 : 0;
        
        const scale = isActive ? interpolate(enterProgress, [0, 1], [0.95, 1]) : isPast ? 0.9 : 0.9;
        const opacity = isActive ? enterProgress : isPast ? 0.3 : 0;
        
        return (
          <div key={i} style={{
            position: 'absolute',
            left: '50%', top: '50%',
            transform: `translate(-50%, -50%) scale(${scale})`,
            opacity,
            maxWidth: '70%',
            background: '#1e293b',
            borderRadius: 16,
            padding: 40,
            border: isActive ? '1px solid #334155' : '1px solid transparent',
          }}>
            {feature.tags?.map(tag => (
              <span key={tag} style={{
                display: 'inline-block', padding: '4px 10px', borderRadius: 4,
                background: feature.tagColor ?? '#3b82f6', color: '#fff', fontSize: 12,
                marginRight: 8, fontWeight: 600,
              }}>{tag}</span>
            ))}
            <h2 style={{ color: '#f8fafc', fontSize: 36, margin: '16px 0 8px' }}>
              {feature.icon} {feature.title}
            </h2>
            <p style={{ color: '#94a3b8', fontSize: 18, lineHeight: 1.6 }}>
              {feature.description}
            </p>
            {feature.codeSnippet && (
              <pre style={{
                background: '#0f172a', borderRadius: 8, padding: 20, marginTop: 20,
                color: '#e2e8f0', fontFamily: "'JetBrains Mono', monospace", fontSize: 14,
              }}>
                {feature.codeSnippet}
              </pre>
            )}
          </div>
        );
      })}
      
      {/* Progress indicator */}
      <div style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
        {features.map((_, i) => (
          <div key={i} style={{
            width: i === activeIndex ? 24 : 8, height: 8, borderRadius: 4,
            background: i <= activeIndex ? '#3b82f6' : '#334155',
          }} />
        ))}
      </div>
    </div>
  );
};
```

## Visual Standards
- Card background: #1e293b with subtle border #334155
- Active card: Full opacity, slight scale up, border visible
- Past cards: Faded to 0.3 opacity, scaled down
- Tags: Colored badges (blue for features, green for new, amber for beta, red for breaking)
- Code snippets: Dark inset with monospace font
- Progress dots: Bottom center, active dot wider
- Title: 36px bold white
- Description: 18px muted (#94a3b8)

## Timing
- Frames per feature: Total duration / feature count
- Enter animation: spring with 80 damping
- Code snippet reveal: 15 frames after card enters
- Tag appear: 5 frames before title
- Between features: 5-frame crossfade

## Accuracy Requirements
- Feature titles must match documentation exactly
- Descriptions must accurately summarize the documented feature
- Code snippets must be exact from documentation
- Tags must reflect real status (don't mark something "New" if it isn't)

---

## Interview Prompts

Answer these questions to generate your feature highlights:

**1. Layout Style**
How should features be displayed?
- cards: One card in focus at a time
- spotlight: Center spotlight with dimmed background
- timeline: Horizontal timeline progression
- grid: All features in a grid

> Example: cards

**2. Features**
List each feature to highlight:

For each provide:
- title: Feature name
- description: Brief description
- icon: Optional emoji
- tags: Optional status tags (comma-separated, e.g., "New,Beta")
- tagColor: Tag badge color (hex, optional)
- codeSnippet: Optional code example
- language: Code language (if codeSnippet provided)

> Example 1: Hot Reload, Edit code and see changes instantly, icon=⚡, tags=New, codeSnippet=npm run dev
> Example 2: Type Safety, Full TypeScript support out of the box, icon=🔒, codeSnippet="const fn = (x: string) => x"
> Example 3: Auto Deploy, Push to git and your site goes live, icon=🚀, tags=Popular

**3. Duration**
Total animation duration (in seconds)?
> Example: 15

---

## Output

Your answered prompts will be converted to:

```json
{
  "features": [
    {
      "title": "Hot Reload",
      "description": "Edit code and see changes instantly without page refresh",
      "icon": "⚡",
      "tags": ["New"],
      "tagColor": "#10b981",
      "codeSnippet": "npm run dev"
    },
    {
      "title": "Type Safety",
      "description": "Full TypeScript support out of the box with zero configuration",
      "icon": "🔒",
      "codeSnippet": "const fn = (x: string) => x.length"
    },
    {
      "title": "Auto Deploy",
      "description": "Push to git and your site goes live automatically",
      "icon": "🚀",
      "tags": ["Popular"],
      "tagColor": "#3b82f6"
    }
  ],
  "layout": "cards",
  "durationInFrames": 450
}
```
