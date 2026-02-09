# App Demo Animation Skill

Renders a simulated application UI showing what the documented software looks like in use. Animates user interactions — clicks, scrolls, input — to demonstrate real application behavior described in documentation.

## Trigger Conditions
- Documentation describes UI components or screens
- "Dashboard", "admin panel", "user interface" references
- Screenshots or UI mockup descriptions in docs
- User workflow walkthroughs
- "Click on...", "Navigate to...", "You'll see..." instructions

## Required Props

```typescript
interface AppDemoProps {
  appName: string;
  screens: Array<{
    id: string;
    title: string;
    layout: 'dashboard' | 'form' | 'list' | 'detail' | 'settings' | 'custom';
    elements: Array<{
      type: 'button' | 'input' | 'card' | 'table' | 'sidebar' | 'header' | 'chart' | 'text' | 'nav';
      label: string;
      position: { x: number; y: number; w: number; h: number }; // percentage-based
      content?: string;
      color?: string;
    }>;
    durationFrames: number;
  }>;
  interactions: Array<{
    screenId: string;
    targetElement: string;  // element label
    action: 'click' | 'type' | 'scroll' | 'hover';
    inputText?: string;
    atFrame: number;        // frame within the screen's duration
  }>;
  browserChrome: boolean;   // Show browser frame around app
  durationInFrames: number;
}
```

## Remotion Implementation Pattern

```tsx
const AppDemoScene: React.FC<AppDemoProps> = ({ screens, interactions, browserChrome }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  
  // Determine active screen
  let cumFrame = 0;
  let activeScreen = screens[0];
  let screenLocalFrame = 0;
  for (const screen of screens) {
    if (frame >= cumFrame && frame < cumFrame + screen.durationFrames) {
      activeScreen = screen;
      screenLocalFrame = frame - cumFrame;
      break;
    }
    cumFrame += screen.durationFrames;
  }
  
  // Find active interactions for this frame
  const activeInteractions = interactions.filter(
    i => i.screenId === activeScreen.id && Math.abs(screenLocalFrame - i.atFrame) < 30
  );
  
  return (
    <div style={{ width, height, background: '#111827' }}>
      {browserChrome && (
        <div style={{ height: 40, background: '#1f2937', display: 'flex', alignItems: 'center', padding: '0 12px' }}>
          <span style={{ color: '#ef4444' }}>●</span>
          <span style={{ color: '#f59e0b' }}>●</span>
          <span style={{ color: '#10b981' }}>●</span>
          <div style={{ flex: 1, margin: '0 12px', background: '#374151', borderRadius: 4, padding: '4px 12px', color: '#9ca3af', fontSize: 12 }}>
            https://app.example.com/{activeScreen.id}
          </div>
        </div>
      )}
      
      <div style={{ position: 'relative', flex: 1 }}>
        {activeScreen.elements.map((el, i) => {
          const enterProgress = spring({ frame: screenLocalFrame, fps, delay: i * 3, config: { damping: 100 } });
          return (
            <div key={i} style={{
              position: 'absolute',
              left: `${el.position.x}%`, top: `${el.position.y}%`,
              width: `${el.position.w}%`, height: `${el.position.h}%`,
              opacity: enterProgress,
            }}>
              <ElementRenderer type={el.type} label={el.label} content={el.content} color={el.color} />
            </div>
          );
        })}
        
        {cursorInteraction && <AnimatedCursor interaction={cursorInteraction} frame={screenLocalFrame} />}
      </div>
    </div>
  );
};
```

## Visual Standards
- App background: #111827 (dark mode default)
- Element backgrounds: #1f2937 for cards, #374151 for inputs
- Accent: #3b82f6 for interactive highlights
- Browser chrome: macOS style, subtle
- Cursor: Custom pointer with click animation (ripple on click)
- Transition between screens: 15-frame crossfade
- Element colors should approximate real app appearance from docs

## Timing
- Screen element stagger: 3 frames per element
- Cursor movement: 20 frames to reach target
- Click animation: 8 frames (scale down + ripple)
- Type animation: 3 frames per character
- Screen transitions: 15-frame crossfade

## Accuracy Requirements
- UI layout must reflect documentation descriptions
- Labels and text must match documentation exactly
- Interaction sequence must follow documented workflows
- Do not invent UI elements not described in documentation

---

## Interview Prompts

Answer these questions to generate your app demo:

**1. App Name**
What is the application called?
> Example: Analytics Dashboard

**2. Screens**
List each screen in the workflow:

For each screen provide:
- id: Unique identifier (e.g., "dashboard", "settings")
- title: Display title
- layout: dashboard | form | list | detail | settings | custom

> Example: dashboard, Analytics Dashboard, dashboard
> Example: settings, Settings, settings

**3. Elements (per screen)**
For each screen, list the UI elements:

For each element provide:
- type: button | input | card | table | sidebar | header | chart | text | nav
- label: Element name/label
- position: x,y,w,h as percentages (e.g., "5,5,30,90")
- content: Text content (for text elements) or inner text
- color: Optional accent color (hex)

**Dashboard Screen Elements:**
> Example: sidebar, Navigation, type=sidebar, position="0,5,15,90", color="#1f2937"
> Example: header, Analytics Dashboard, type=header, position="15,5,85,10"
> Example: card-1, Total Users 12,847, type=card, position="17,18,25,20", color="#1e293b"
> Example: card-2, Revenue $48.2K, type=card, position="45,18,25,20"
> Example: card-3, Active 3,421, type=card, position="73,18,25,20"

**4. Interactions**
Define user interactions:

For each provide:
- screenId: Which screen
- targetElement: Element label to interact with
- action: click | type | scroll | hover
- inputText: Text to type (for type action)
- atFrame: When in the screen (seconds * 30)

> Example: dashboard, sidebar-item-2, click, at=2
> Example: dashboard, settings-btn, click, at=4

**5. Browser Chrome**
Show browser frame around the app?
> Example: true

**6. Screen Durations**
How long should each screen display (in seconds)?

> Example: dashboard, 5
> Example: settings, 4

**7. Total Duration**
Total animation duration (in seconds)?
> Example: 10

---

## Output

Your answered prompts will be converted to:

```json
{
  "appName": "Analytics Dashboard",
  "browserChrome": true,
  "screens": [
    {
      "id": "dashboard",
      "title": "Analytics Dashboard",
      "layout": "dashboard",
      "durationFrames": 150,
      "elements": [
        { "type": "sidebar", "label": "Navigation", "position": { "x": 0, "y": 5, "w": 15, "h": 90 } },
        { "type": "header", "label": "Analytics Dashboard", "position": { "x": 15, "y": 5, "w": 85, "h": 10 } },
        { "type": "card", "label": "Total Users", "position": { "x": 17, "y": 18, "w": 25, "h": 20 }, "content": "12,847" },
        { "type": "card", "label": "Revenue", "position": { "x": 45, "y": 18, "w": 25, "h": 20 }, "content": "$48.2K" },
        { "type": "card", "label": "Active", "position": { "x": 73, "y": 18, "w": 25, "h": 20 }, "content": "3,421" }
      ]
    },
    {
      "id": "settings",
      "title": "Settings",
      "layout": "settings",
      "durationFrames": 120,
      "elements": []
    }
  ],
  "interactions": [
    { "screenId": "dashboard", "targetElement": "settings-btn", "action": "click", "atFrame": 90 }
  ],
  "durationInFrames": 270
}
```
