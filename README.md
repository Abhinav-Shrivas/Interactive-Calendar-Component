# 📅 Interactive Wall Calendar Component

A polished, interactive React calendar component inspired by a physical wall calendar aesthetic. Features date range selection, integrated notes, seasonal themes, and full responsive design.

## ✨ Key Features

### Core
- **Wall Calendar Aesthetic** — Spiral binding, hero images, diagonal accent shapes, lined-paper notes area
- **Date Range Selector** — Click to set start/end dates with visual states (start, end, in-range, hover preview)
- **Integrated Notes** — Monthly notes + range-specific notes with auto-save to localStorage
- **Fully Responsive** — Desktop (side-by-side), Tablet (stacked), Mobile (compact) layouts

### Creative Extras
- 🌗 **Dark/Light Theme Toggle** — Smooth transitions with persisted preference
- 🎨 **Per-Month Accent Colors** — Each month has a unique accent color that dynamically updates
- 🖼️ **Seasonal Hero Images** — 4 unique AI-generated landscape images for Winter, Spring, Summer, Autumn
- 🎉 **Holiday Markers** — US public holidays shown with colored dot indicators
- ⌨️ **Keyboard Navigation** — Arrow keys to navigate months
- 💾 **Persistent State** — Notes and theme saved to localStorage
- 🖨️ **Print-Friendly** — Clean print stylesheet
- ♿ **Accessible** — ARIA labels, focus-visible states, semantic HTML

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite** | Build tool & dev server |
| **date-fns** | Date calculations |
| **Vanilla CSS** | Styling with CSS custom properties |
| **localStorage** | Client-side persistence |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Production Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Calendar/
│   │   ├── Calendar.jsx          # Main orchestrator
│   │   ├── CalendarHeader.jsx    # Hero image + month/year overlay
│   │   ├── CalendarGrid.jsx      # 7×6 day grid
│   │   ├── DayCell.jsx           # Individual day with selection states
│   │   ├── MonthNavigation.jsx   # Prev/Next/Today controls
│   │   └── Calendar.css
│   ├── Notes/
│   │   ├── NotesPanel.jsx        # Notes with tabs (monthly/range)
│   │   └── Notes.css
│   └── ThemeSwitcher/
│       ├── ThemeSwitcher.jsx     # Dark/light toggle
│       └── ThemeSwitcher.css
├── hooks/
│   ├── useCalendar.js            # Month navigation & grid generation
│   ├── useDateRange.js           # Range selection state machine
│   └── useNotes.js               # Notes CRUD + localStorage
├── data/
│   ├── monthThemes.js            # Per-month images & colors
│   └── holidays.js               # US holiday data
├── utils/
│   └── dateUtils.js              # Date helpers wrapping date-fns
├── App.jsx                       # Root with theme management
├── App.css
├── index.css                     # Design system tokens
└── main.jsx                      # Entry point
```

## 🎨 Design Decisions

1. **No external calendar library** — Built from scratch using `date-fns` for date math only, demonstrating deeper frontend skills.

2. **CSS Custom Properties** — Enables runtime theme switching without any CSS-in-JS overhead. The accent color changes dynamically per month.

3. **State Machine for Range Selection** — Three-phase approach (idle → selecting → complete) provides clear, predictable UX behavior.

4. **Component Architecture** — Small, focused components with single responsibilities. Custom hooks separate data/logic from presentation.

5. **Responsive Strategy** — CSS Grid + Flexbox with 3 breakpoints. Notes panel moves from sidebar (desktop) to bottom section (mobile).

## 📱 Responsive Breakpoints

| Width | Layout |
|---|---|
| ≥ 1024px | Side-by-side (notes left, calendar right) |
| 768–1023px | Stacked with notes below calendar |
| < 768px | Compact mobile with smaller elements |

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `←` Arrow Left | Previous month |
| `→` Arrow Right | Next month |
| `Tab` | Navigate between interactive elements |
