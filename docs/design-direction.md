# Public portfolio design direction

**Status:** Active visual direction, being applied section by section.<br>
**Source:** Repository-level audit against the selected `essential-claude-skills/skills/vibe-coding` guidance.<br>
**Verification boundary:** This is a source and production-build review. A real browser/device layout review, deployed-site check, contrast sampling, and Lighthouse run have not been performed in this sandbox.

## Direction: a warm editorial work journal

The public site should feel like a thoughtful person describing real work—not a generic agency template. The subject is Aayush's unusual overlap of market research, payroll and office operations, and web creation. The visual language uses editorial type, warm ink surfaces, quiet rules, and one terracotta accent. Specific work history and outcomes carry the personality; decorative effects do not.

### Tokens

| Role | Value |
|---|---|
| Dark page background | `hsl(24 12% 7%)` |
| Raised surface | `hsl(24 10% 10%)` |
| Primary text | `hsl(38 24% 93%)` |
| Secondary text | `hsl(30 9% 65%)` |
| Border | `hsl(24 8% 21%)` |
| Signal accent | Terracotta, `hsl(17 70% 59%)` in dark UI |
| Display type | Newsreader; Cormorant Garamond for selected expressive passages |
| Interface/body type | Work Sans |
| Metadata | DM Mono |

These values are implemented in `src/index.css` and used by the homepage hero. Admin retains its own separate CMS visual system.

## Design rules for remaining sections

- Lead with verifiable specifics from the resume, projects, and day-to-day work; write in direct first-person language where it helps.
- Use project imagery only when it represents the work accurately. The current Unsplash imagery and remote project preview need verification before being presented as client deliverables.
- Avoid unsupported testimonial quotes, invented metrics, stock-person portraits presented as Aayush, and duplicated outcomes. Keep the payroll-time result tied to its SY Pharma context.
- Prefer editorial composition, rules, typographic scale, and purposeful asymmetry over repeated rounded cards, blurred blobs, glass surfaces, and decorative gradients.
- Give every interaction a real purpose and destination. Preserve keyboard, focus, reduced-motion, and mobile behavior.
- Use animation only when it clarifies hierarchy or feedback; static content must remain complete and legible without it.
- Check all viewport sizes and real browser behavior before making a visual or performance claim.

## Source audit notes

The prior palette and font system used a near-black/blue identity, Space Grotesk and Inter, plus repeated glow/orb, glass-card, and rounded-panel patterns. Several homepage sections repeat the same 90% payroll outcome. The About page uses a remote stock portrait, and the featured project currently uses remote interior imagery and an unverified preview URL. These are content and trust issues as much as styling issues, so the next passes should address both.

## Change log

- **Hero:** Replaced the centered-tech/gradient panel treatment with an asymmetric editorial headline and a short, experience-grounded work thread. Availability is now quiet text rather than a pulsing status light.
- **Skills:** Replaced proficiency percentages and the interactive wheel with a career chronology based on the resume, skill tags, and tools.
- **Foundation:** Replaced the public palette's default sky-blue/near-black combination with warm ink and terracotta; changed display/body typography to Newsreader and Work Sans.
