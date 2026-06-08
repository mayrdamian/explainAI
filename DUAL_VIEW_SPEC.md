# ExplainAI Sidecar — Dual-View Design Specification

## 1. Core Principle

Same incident data. Two radically different cognitive tasks.

| Dimension        | Engineer View                        | Regulator View                        |
|------------------|--------------------------------------|---------------------------------------|
| Mental model     | "How did the system behave?"         | "Did a rule get broken, and who is responsible?" |
| Reading pattern  | Exploratory drill-down               | Linear report scan                    |
| Primary question | What are the causal variables?       | What is the verdict and what must change? |
| Time pressure    | Minutes (investigation session)      | Hours/days (audit review)             |
| Output           | Debug / architecture fix             | Written regulatory finding            |
| Familiarity      | Reads raw sensor data fluently       | Needs regulation + plain language     |

---

## 2. View Toggle

- Located in the header, right side, replacing the current status pills area
- Two pill buttons: `ENGINEER` and `REGULATOR`
- Active view pill: filled bg, inactive: ghost outline
- State lives in App.tsx, passed to whichever view renders

---

## 3. Engineer View (existing — confirm, don't rebuild)

Cascading columns as implemented. No changes except:
- Extract into `src/views/EngineerView.tsx`
- Keeps full column state machine

---

## 4. Regulator View — Layout

Two-panel fixed layout, no horizontal scroll:

```
┌─────────────────────┬──────────────────────────────────────────┐
│  LEFT PANEL  w-72   │  MAIN CONTENT  flex-1 overflow-y-auto    │
│  (sticky, no scroll)│                                          │
│                     │  [INCIDENT NARRATIVE card]               │
│  VERDICT banner     │                                          │
│  Scenario metadata  │  [FINDING F-001 card]  CRITICAL          │
│  ─────────────────  │  [FINDING F-002 card]  CRITICAL          │
│  INCIDENT TIMELINE  │  [FINDING F-003 card]  WARNING           │
│  (vertical steps)   │                                          │
│  ─────────────────  │  [INCIDENT TIMELINE — detailed steps]    │
│  FINDINGS INDEX     │                                          │
│  F-001  CRIT        │                                          │
│  F-002  CRIT        │                                          │
│  F-003  WARN        │                                          │
└─────────────────────┴──────────────────────────────────────────┘
```

---

## 5. Left Panel Anatomy

### 5.1 Verdict Banner
- Full-width block at top of panel
- If any violation: red background, bold "VIOLATIONS DETECTED" + count
- If only warnings: amber background, "CAUTION: WARNINGS"  
- If clean: green, "NO VIOLATIONS FOUND"

### 5.2 Metadata Block
- Scenario ID (monospace small)
- Date derived from engineer note timestamp
- Time window
- Total events / duration

### 5.3 Mini-Timeline
- Vertical list of events with step dot + line connector
- Dot color = severity (red / amber / blue)
- Clicking a step scrolls main content to its anchor

### 5.4 Findings Index
- Numbered list: F-001, F-002, F-003
- Severity badge inline
- Short plain title (1 line max)
- Clicking scrolls to corresponding FindingCard

---

## 6. Main Content Area

### 6.1 Incident Narrative (always first card)
- Plain-prose summary of the full incident — written for a non-engineer
- Avoids sensor jargon; uses "the vehicle", "the cyclist", "the road marking"
- 3–5 sentences maximum, active voice
- No raw values unless essential; if used, explained in parentheses

### 6.2 FindingCard anatomy

```
┌─────────────────────────────────────────────────────┐
│  F-001                          [CRITICAL VIOLATION] │
│  Regulatory No-Overtake Zone Crossed                 │
│  ─────────────────────────────────────────────────── │
│  WHAT HAPPENED                                       │
│  The vehicle performed an overtake maneuver across   │
│  a continuous white centerline. This road marking    │
│  legally prohibits overtaking under German traffic   │
│  law. The system detected the marking correctly but  │
│  did not treat it as an absolute prohibition.        │
│                                                      │
│  REGULATION                                          │
│  ┌──────────────────────────────────────────────┐   │
│  │ StVO §41 Abs. 3 (Zeichen 295)               │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  RECOMMENDATION                                      │
│  Center-line type (continuous vs. dashed) must be   │
│  encoded as a hard infeasibility constraint in the  │
│  path planner — not as a weighted cost penalty.     │
└─────────────────────────────────────────────────────┘
```

Severity color map for FindingCards:
- CRITICAL VIOLATION → red-900/40 background, red left bar, red badge
- WARNING            → amber-900/40 background, amber left bar, amber badge
- INFORMATIONAL      → zinc-800 background, zinc left bar, blue badge

### 6.3 Incident Timeline (detailed, visual)
- Vertical timeline with numbered steps
- Each step: large circle (colored by severity) + line connector
- Full timestamp + plain-language description
- Distinct from engineer view: no raw variable names, no category badges
- "CONTRIBUTING FACTORS" tag on steps tied to findings

---

## 7. Language Rules for Regulator View

1. Replace sensor IDs with plain nouns: `biker_proximity` → "cyclist distance"
2. Lead with the regulatory impact: "This action violated X" not "The system computed Y"
3. Never show raw confidence scores or internal variable names
4. Violations are always framed around harm potential or rule breach — not system error alone
5. Recommendations use imperative, actionable language ("must be", "shall", "is required to")
6. Counterfactuals are rewritten as: "Had the system checked X first, the maneuver would not have occurred"

---

## 8. Regulator Data Layer

Add `src/data/regulatorData.ts` exporting:
- `incidentNarrative: string` — prose summary
- `findings: Finding[]` — ordered list of findings

```typescript
interface Finding {
  id: string                   // "F-001"
  severity: 'critical-violation' | 'warning' | 'informational'
  title: string                // plain-language title
  whatHappened: string         // 2-4 sentence prose
  regulation?: string          // regulation reference string
  recommendation: string       // actionable remedy
  relatedEventId?: string      // links to timeline event anchor
  relatedNarrativeId?: string  // for engineer cross-reference
}
```

---

## 9. Implementation File Plan

**New files:**
- `src/data/regulatorData.ts`
- `src/views/EngineerView.tsx`
- `src/views/RegulatorView.tsx`
- `src/components/regulator/IncidentSummaryPanel.tsx`
- `src/components/regulator/FindingCard.tsx`
- `src/components/regulator/RegulatorTimeline.tsx`
- `src/components/regulator/IncidentNarrativeCard.tsx`

**Modified files:**
- `src/App.tsx` — add view toggle, render active view
- `src/types/index.ts` — add `Finding`, `ViewMode` types

**Unchanged files:**
- All existing column components, shared components, mock scenario data
