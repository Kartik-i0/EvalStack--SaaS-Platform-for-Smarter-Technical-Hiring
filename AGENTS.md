# EvalStack design rules (apply to all UI work, now and in future)

## Structure
- Component-based: ui/ (base), layout/, features/<name>/
- Pages only compose components
- Reuse an existing component before creating one

## Theme (use tokens, never hardcode colors)
- Background #FAF9F5, surface #FFFFFF, border #E8E6DC
- Text #1F1E1D, muted #6B6861
- Primary #AE5233, hover #934329 (primary actions and active states only)

## Style
- Industry-standard B2B tool: clean, dense, consistent
- Short labels, no marketing copy or filler text
- No gradients, glassmorphism, emojis, glows, hero sections
  or decorative cards
- 8px spacing, 6-8px radius, one font, Lucide icons
- Semantic colors allowed for success, warning and error

## Every screen
- Loading, empty and error states
- Responsive and keyboard accessible
- No fake data

## Workflow
- Plan first, then build in small steps and stop for review