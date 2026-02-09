# 📱 ScreenFlow

UI workflow animations. Simulated apps with cursor interactions.

## 🎯 Interview

**1. App Name**
What application?
> Example: "Analytics Dashboard"

**2. Screens**
List each screen:

| Field | Description |
|-------|-------------|
| id | Unique name |
| title | Display title |
| layout | dashboard / form / list / detail / settings |

**3. Elements**
For each screen, list elements:

> type=header, label=Dashboard, position="0,0,100,10"
> type=card, label=Users, position="5,15,28,20"

**4. Interactions**
User actions:

> screen=dashboard, target=Settings, action=click

**5. Browser Chrome?**
true / false

---

## 📤 Output

```json
{
  "appName": "Analytics Dashboard",
  "browserChrome": true,
  "screens": [
    {
      "id": "dashboard",
      "title": "Dashboard",
      "layout": "dashboard",
      "elements": [
        { "type": "header", "label": "Dashboard", "position": { "x": 0, "y": 0, "w": 100, "h": 10 } },
        { "type": "card", "label": "Users: 12,847", "position": { "x": 5, "y": 15, "w": 28, "h": 20 } }
      ]
    }
  ],
  "interactions": [
    { "screenId": "dashboard", "targetElement": "Settings", "action": "click", "atFrame": 120 }
  ]
}
```

---

## 🎨 Element Types

- `header` / `sidebar` / `card` / `button` / `input` / `table` / `chart` / `text`

## ⏱️ Timing

- Element stagger: 3 frames
- Cursor move: 20 frames
- Click: 8 frames
