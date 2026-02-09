# Chart Visualization Animation Skill

Renders animated charts and graphs from documentation data. Bars grow, lines draw, pies segment — all driven by `useCurrentFrame()`. Supports bar, line, pie, area, and comparison charts.

## Trigger Conditions
- Documentation contains numerical data, benchmarks, comparisons
- Performance metrics or statistics
- Content with tables of numbers
- "compared to", "X% faster", "benchmark results"
- Capacity planning, scaling documentation

## Required Props

```typescript
interface ChartVisualizationProps {
  title: string;
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'comparison';
  data: Array<{
    label: string;
    value: number;
    color?: string;
    highlight?: boolean;
  }>;
  xAxisLabel?: string;
  yAxisLabel?: string;
  unit?: string;           // e.g., "ms", "%", "req/s"
  showValues: boolean;     // Display numeric values on chart
  animationStyle: 'stagger' | 'simultaneous' | 'left-to-right';
  durationInFrames: number;
}
```

## Remotion Implementation Pattern

```tsx
// BAR CHART - staggered spring animation
const STAGGER_DELAY = 5;
const maxValue = Math.max(...data.map(d => d.value));

{data.map((item, i) => {
  const delay = i * STAGGER_DELAY;
  const heightProgress = spring({ frame, fps, delay, config: { damping: 200 } });
  const barHeight = heightProgress * (item.value / maxValue) * chartHeight;
  
  return (
    <div key={i} style={{
      position: 'absolute',
      bottom: 0,
      left: barX(i),
      width: barWidth,
      height: barHeight,
      background: item.color ?? defaultColors[i % defaultColors.length],
      borderRadius: '4px 4px 0 0',
    }}>
      {showValues && heightProgress > 0.8 && (
        <span style={{ position: 'absolute', top: -28, color: '#e2e8f0' }}>
          {item.value}{unit}
        </span>
      )}
    </div>
  );
})}

// LINE CHART - progressive draw via SVG path
const pathLength = calculatePathLength(points);
const drawProgress = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: 'clamp' });
<path d={linePath} strokeDasharray={pathLength} strokeDashoffset={pathLength * (1 - drawProgress)} />
```

## Visual Standards
- Background: #0f172a (slate-900) or transparent for compositing
- Default palette: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']
- Axis lines: #334155, 1px
- Axis labels: #94a3b8, 14px sans-serif
- Value labels: #e2e8f0, 16px, appear after bar reaches ~80% height
- Grid lines: #1e293b, dashed
- Highlighted items get a subtle glow effect

## Timing
- Bar stagger: 5 frames per bar
- Line draw: 60 frames total
- Pie segments: 8 frames stagger per segment
- Value label fade-in: 10 frames after element reaches target
- Chart title: Visible from frame 0
- Axis labels: Visible from frame 0

## Accuracy Requirements
- Values must be EXACT from documentation
- Axis scales must be mathematically correct
- Proportions must accurately reflect data ratios
- Units must be labeled clearly
- No decorative data — every point must come from the source

---

## Interview Prompts

Answer these questions to generate your chart animation:

**1. Chart Title**
What is the title of this chart?
> Example: "Request Latency by Region"

**2. Chart Type**
What kind of chart?
- bar: Vertical bars comparing values
- line: Connected points showing trends
- pie: Circular segments showing proportions
- area: Filled line chart
- comparison: Side-by-side bars

> Example: bar

**3. Data Points**
List each data point:

For each provide:
- label: Category name (e.g., "US East", "EU West")
- value: Numeric value (e.g., 45, 120)
- highlight: Mark as highlighted (true/false, optional)

> Example: US East, 45
> Example: US West, 62
> Example: EU West, 89
> Example: EU Central, 78
> Example: Asia Pacific, 124

**4. Unit (Optional)**
What unit is the value in?
> Example: ms
> Example: %
> Example: req/s
> Example: (leave blank if none)

**5. Axis Labels (Optional)**
X-axis label:
> Example: Region

Y-axis label:
> Example: Response Time (ms)

**6. Show Values**
Should numeric values be displayed on the chart?
> Example: true

**7. Animation Style**
How should elements animate?
- stagger: One by one (left to right or sequential)
- simultaneous: All at once
- left-to-right: Progressive reveal

> Example: stagger

**8. Duration**
How long should the animation be (in seconds)?
> Example: 4

---

## Output

Your answered prompts will be converted to:

```json
{
  "title": "Request Latency by Region",
  "chartType": "bar",
  "data": [
    { "label": "US East", "value": 45 },
    { "label": "US West", "value": 62 },
    { "label": "EU West", "value": 89 },
    { "label": "EU Central", "value": 78 },
    { "label": "Asia Pacific", "value": 124 }
  ],
  "xAxisLabel": "Region",
  "yAxisLabel": "Response Time (ms)",
  "unit": "ms",
  "showValues": true,
  "animationStyle": "stagger",
  "durationInFrames": 120
}
```
