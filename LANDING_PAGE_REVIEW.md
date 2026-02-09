# KAGE Landing Page: Concept Review & Build Roadmap

## 📋 What You Have

I've created a **complete concept document** + **component skeleton** for a single-page landing experience that positions KAGE as a AAA game studio reveal.

### Files Created:
1. **[LANDING_PAGE_CONCEPT.md](LANDING_PAGE_CONCEPT.md)** — Full design specification (sections, animations, responsive behavior, accessibility, performance strategy)
2. **Component skeleton files:**
   - `src/pages/Landing.jsx` — Master page structure
   - `src/components/landing/HeroSection.jsx` — Cinematic intro (reuses your existing Hero)
   - `src/components/landing/LoreSection.jsx` — Story progression
   - `src/components/landing/CharactersSection.jsx` — Interactive roster
   - `src/components/landing/WorldSection.jsx` — Environment showcase
   - `src/components/landing/MediaSection.jsx` — Gallery + lightbox
   - `src/components/landing/FeaturesSection.jsx` — Gameplay pillars
   - `src/components/landing/CTASection.jsx` — Wishlist + newsletter
   - `src/components/landing/Footer.jsx` — Credits + links

---

## 🎯 Landing Page at a Glance

**Single-scroll experience | 6–8 minutes of seamless storytelling | AWwards-competitive**

```
HERO [pinned scroll] (8–10s experience)
  ↓ Video + logo reveal + audio
  ↓ Scroll hint

LORE [scroll reveals] (15–20s)
  ↓ Story beats (parallax support)
  ↓ Narrative progression

CHARACTERS [interactive cards] (20–30s)
  ↓ 3-column grid, click for detail
  ↓ Relationship hints (hover)

WORLD [3D parallax] (20–30s)
  ↓ 4 locations with mouse + scroll parallax
  ↓ Atmospheric layers

MEDIA [dynamic gallery] (25–35s)
  ↓ Masonry grid, video + screenshots
  ↓ Lightbox modal on click

FEATURES [tech highlights] (15–20s)
  ↓ 6 gameplay pillars with icons
  ↓ Particle background

CTA [action section] (5–10s)
  ↓ Wishlist button (Steam)
  ↓ Newsletter signup
  ↓ Social links

FOOTER [credits] (static)
  ↓ Studio info, links, legal
```

---

## 🔍 What Needs Your Review

### 1. **Section Order**
Current flow: Hero → Lore → Characters → World → Media → Features → CTA → Footer

**Question:** Should any sections be shuffled? Removed? Added?
- (e.g., Do you want "Behind the Scenes" or "Team Credits" as a separate section?)

### 2. **Visual Themes**
- **Colors:** Black + crimson red + neon green accents
- **Typography:** FontOne (bold), FontSix (handwritten), FontThree (rough)
- **Mood:** Dark, dramatic, game-studio scale

**Question:** Happy with this or want adjustments?

### 3. **Animations**
- Scroll-triggered reveals (GSAP + ScrollTrigger)
- Parallax layers (multiple speeds)
- Micro-interactions (hover glow, scale)
- Stagger timing (0.1–0.15s per item)

**Question:** Any specific animations you want added/removed?

### 4. **Interactive Elements**
- Character cards (click → detail modal)
- Media gallery (click → lightbox video)
- World locations (hover → info reveal)
- Newsletter form (simple email signup)

**Question:** Any interactions missing or too complex?

### 5. **Content Gaps**
These placeholders need real content:
- Hero taglines ✓ (you have existing text)
- Story beats (you have data in storyData.js)
- Character data (names, images, relationships)
- World locations (4 major areas)
- Media items (videos, screenshots)
- Feature list ✓ (I created sample 6 features)

**Question:** Can you provide this data or should I source it from your existing files?

---

## 🛠️ Next Steps (After Approval)

### **Phase 1: Build Core Components (Week 1)**
- [ ] Connect all sections into working page
- [ ] Replace placeholders with real content
- [ ] Implement scroll-triggered animations
- [ ] Style responsive layout (mobile-first)

### **Phase 2: Interaction Polish (Week 2)**
- [ ] Character relationship visualization (SVG lines)
- [ ] Video modal with custom player
- [ ] Newsletter form validation + submission
- [ ] Hover effects and micro-interactions
- [ ] Audio control refinement

### **Phase 3: Performance & Accessibility (Week 3)**
- [ ] Lazy-load images and videos
- [ ] Image compression & WebP/AVIF optimization
- [ ] Reduce particle counts on mobile
- [ ] Add `prefers-reduced-motion` support
- [ ] Keyboard navigation + ARIA labels
- [ ] Accessibility audit (WCAG AA)

### **Phase 4: Polish & Launch (Week 4)**
- [ ] Performance profiling (Lighthouse)
- [ ] Cross-browser testing
- [ ] Final animation tweaks
- [ ] Deploy to production
- [ ] Monitor and iterate

**Timeline: 4 weeks for a polished, production-ready landing page**

---

## 🎨 Design Decisions Explained

| Decision | Why |
|----------|-----|
| **Single-scroll vs. multi-page** | Maintains cinematic flow, AWards-competitive, better mobile UX |
| **Pinned hero section** | Gives users time to absorb intro (game studio standard) |
| **Character relationships** | Hints at narrative depth without spoiling story |
| **Parallax + mouse interaction** | Adds depth, encourages exploration, tech showcase |
| **Newsletter signup** | Builds community, captures lead emails |
| **Dark + crimson palette** | Game aesthetic, high contrast, focused attention |

---

## 📊 Success Metrics

Once built, we'll measure:

- **Performance:** LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Mobile UX:** 60fps animations, touch-friendly interactions
- **Accessibility:** WCAG AA compliant, keyboard navigable
- **Engagement:** scroll depth, video plays, button clicks
- **Studio vibes:** "Does this feel AAA?" feedback from peers

---

## ❓ Questions for You

1. **Content:** Can you provide real character data, story beats, media files? Or should I create placeholder structure first?

2. **Interactivity:** Any custom interactions you want that aren't in the concept? (e.g., playable mini-game, drag/swipe mechanics, easter eggs)

3. **Animations:** Any specific animation libraries/styles you prefer? (e.g., more bouncy, more minimal, more 3D)

4. **Timeline:** 4-week build is standard; do you have a deadline?

5. **Hybrid approach:** After this landing page is done, how do you envision the "hybrid" multi-page experience? (e.g., detailed character wiki, lore pages, team showcase)

---

## 🎬 Current State

✅ Concept & component skeleton complete  
⏳ Awaiting your review + approval  
⏳ Ready to start building Phase 1

**Next action:** Review this concept, share feedback, and we'll kick off the build.

---

## Resources

- Full spec: [LANDING_PAGE_CONCEPT.md](LANDING_PAGE_CONCEPT.md)
- Component files: `src/components/landing/`
- Main page: `src/pages/Landing.jsx`

All files are ready for iteration. No code is locked in—happy to pivot on any section.

