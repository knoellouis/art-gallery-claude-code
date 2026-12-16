# Research behind the rules

Each rule in `SKILL.md` traces back to one of these sources.

| Rule | Source |
| --- | --- |
| Status for loading, errors, counts and current page | Nielsen Norman Group, *10 Usability Heuristics* (#1 Visibility of system status) – https://www.nngroup.com/articles/ten-usability-heuristics/ |
| Recognition over recall, consistent nav on every page, minimalist UI | NN/g heuristics #4, #6, #8 (same source) |
| Empty states explain why and give a next step | NN/g, *Designing Empty States in Complex Applications* – https://www.nngroup.com/articles/empty-state-interface-design/ |
| Bottom nav on mobile for 3–5 top destinations, swapped for another pattern on large screens | Material Design, Bottom navigation – https://m1.material.io/components/bottom-navigation.html ; Apple HIG, Tab bars – https://developer.apple.com/design/human-interface-guidelines/tab-bars |
| Targets ≥ 24×24 (AA), 44×44 preferred (AAA 2.5.5) | W3C, *What's new in WCAG 2.2* (2.5.8 Target Size) – https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ |
| Focus never fully hidden by sticky or fixed bars | WCAG 2.2, 2.4.11 Focus Not Obscured (Minimum) – same source; WebAIM WCAG 2.2 checklist – https://webaim.org/standards/wcag/wcag22 |
| Text 4.5:1, UI components 3:1 | WCAG 2.2, 1.4.3 and 1.4.11 – https://www.w3.org/TR/WCAG22/ |
| Reserve image space with width/height or aspect-ratio | web.dev, *Optimize Cumulative Layout Shift* – https://web.dev/articles/optimize-cls |
| Respect reduced motion | MDN, `prefers-reduced-motion` – https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion ; web.dev, *prefers-reduced-motion* – https://web.dev/articles/prefers-reduced-motion |
| Online collections must move past bare usability to emotional engagement (visceral, behavioral, reflective) | C. MacDonald, *Assessing the User Experience of Online Museum Collections*, Museums and the Web 2015 |
| Museum sites lose users through navigation flaws ("lost in gallery space") | P. Marty & M. Twidale, First Monday 9(9), 2004 |

## Why "the art sets the room"

Physical museums paint walls to suit a collection, and they hang work at a shared centerline so the eye travels calmly. On screen, the API gives every artwork a five-color palette. Using its darkest tone as the backdrop of the details page frames each piece in its own color world. It reuses data the app already loads, adds no extra requests and is guaranteed legible by the contrast floor in `getRoomColor`. Everywhere else the wall stays neutral, so the art carries the color.
