# KAGE: Gaming Studio Landing Page Concept
## One-Page Cinematic Experience | AWwards Competitive

---

## 📐 Page Architecture (Single-Scroll Narrative)

```
[HERO SECTION]
    ↓ Pin + video reveal + dramatic title (5-8s experience)
    ↓ Dust particles + katana animations
    ↓ Audio immersion begins

[LORE SECTION]
    ↓ Story beats as you scroll (text reveal + parallax)
    ↓ Key narrative moments highlighted
    ↓ Character silhouettes teased

[CHARACTERS SECTION]
    ↓ Interactive character cards (clip-path reveal on scroll)
    ↓ Hover = subtle profile popup / relationship hint
    ↓ Relationship connection lines (canvas or SVG)

[WORLD SECTION]
    ↓ Environment showcase (3D perspective parallax)
    ↓ Multiple location cards with scroll-triggered reveals
    ↓ Immersive fog + atmospheric effects

[MEDIA SHOWCASE]
    ↓ Dynamic gallery (video clips + key art)
    ↓ Scroll-triggered reveal with staggered timing
    ↓ Play button overlays (modal or full-screen video)

[GAME FEATURES]
    ↓ Gameplay highlights (cards or timeline)
    ↓ Technical achievements callout
    ↓ Difficulty tiers / playstyle options

[CALL TO ACTION]
    ↓ Wishlist button (Steam / platform)
    ↓ Newsletter signup (optional)
    ↓ Studio credits / footer

---

## 🎨 Visual Direction

### Color Palette
- **Primary:** Black (#000) + Dark gray (#111, #222)
- **Accent:** Crimson (#dc2626) + Blood red (#991b1b)
- **Secondary:** Ash gray (#404040), Deep brown (#44290f)
- **Highlight:** Neon green (#83f105) — for CTAs and interactive hints

### Typography Hierarchy
- **Hero Title:** FontSix (Sukajan Brush) — emotional, handwritten energy
- **Section Headers:** FontOne (Japan Ramen) — bold, game-like presence
- **Body Text:** Sans-serif (system font or Segoe UI) — readability
- **Accent:** FontThree (NinjaKage Rough) — for lore snippets and callouts

### Grid & Spacing
- **Max-width:** 1440px centered with breathing room
- **Gutter:** 2–4rem on desktop, 1–2rem on mobile
- **Section padding:** 120px vertical (desktop), 60px (mobile)
- **Aspect ratio:** Embrace full-bleed video/images (16:9 or cover fit)

---

## ✨ Section Breakdown

### 1. **HERO [Pinned Scroll]** ⏱️ 8-10s
**Goal:** Cinematic reveal, set tone, capture attention.

**Flow:**
1. Black screen → GSAP timeline begins
2. First overlay: "WHISPERS OF THE BLADE" (fade in, hold, fade out)
3. Second overlay: "BREAKS THE SILENCE" (fade in, hold, fade out)
4. Video fades in with blur removal
5. Logo (KAGE) letters reveal with:
   - Dust bursts per letter
   - Katana slides in
   - Micro-vibration on impact
6. Ambient audio (wind + orchestral sting)
7. Bottom-left story tagline appears
8. Scroll hint appears (fade in on bottom-right)

**Interactions:**
- Click volume button to toggle audio
- Scroll-to-continue hint (subtle)
- No clickable distractions (focused experience)

**Technical:**
- Video plays on play trigger (not autoplay)
- Fog + parallax layers in background
- Particle system for dust bursts
- Will-change optimization for transforms

---

### 2. **LORE [Scroll Reveal]** ⏱️ 15-20s scroll
**Goal:** Introduce story through progressive reveals.

**Flow:**
```
Heading (scroll-in from top):
"In shadows, legends are born."

Narrative beats (staggered scroll-reveals):
1. "A world consumed by chaos..." [left slide-in]
2. "Where honor meant everything..." [right slide-in]
3. "One warrior rises..." [center zoom-in]

Visual support:
- Parallax background (semi-transparent landscape)
- Character silhouettes fade in behind text
- Small video clips of key moments
- Quote emphasis (FontThree, larger, red glow)
```

**Interactions:**
- Scroll-triggered reveals (opacity + transform)
- Parallax background shifts with scroll
- Hover on key phrases = inline callout tooltip

**Technical:**
- ScrollTrigger with staggered timelines
- Text animation per paragraph
- Lazy-load background images

---

### 3. **CHARACTERS [Interactive Cards]** ⏱️ 20-30s scroll
**Goal:** Introduce cast; hint at relationships.

**Flow:**
```
Heading: "Meet the Warriors"

Character grid (3 columns on desktop, 1 on mobile):
┌─────────┬─────────┬─────────┐
│ KAGE    │ RIN     │ AKIRA   │
│ [Image] │ [Image] │ [Image] │
│ Shadow  │ The Way │ The Way │
│ Seeker  │ Giver   │ Taker   │
└─────────┴─────────┴─────────┘

Each card on scroll-into-view:
- Clip-path reveal (circle → full image)
- Title fade-in + scale 0.9 → 1
- Role/subtitle slide-up from bottom

On hover (desktop):
- Subtle glow around card
- Relationship lines draw (SVG animation) to other characters
- Profile snippet appears (name, age, weapon, one-liner)

Click card:
- Modal or full-screen expand
- More detailed lore, abilities, story arc
```

**Interactions:**
- Scroll-in animations per card
- Hover reveals relationships
- Click for detail modal
- Mobile: tap = expand inline or modal

**Technical:**
- CSS Grid + clip-path for reveal
- SVG relationship lines (draw animation)
- React state for modal open/close
- Lazy-load character portraits

---

### 4. **WORLD [3D Parallax]** ⏱️ 20-30s scroll
**Goal:** Showcase game environment with depth.

**Flow:**
```
Heading: "A World of Shadows & Secrets"

Full-bleed sections (vertical scroll, horizontal parallax layers):
┌─────────────────────────────┐
│ Mountains (background)       │  [slowest parallax]
│    ↓
│ Fog layer
│    ↓
│ Castle (mid-ground)          │  [medium parallax]
│    ↓
│ Forest (foreground)          │  [fastest parallax]
│
│ Location card (text overlay):│
│ Location name, description,  │
│ atmosphere mood              │
└─────────────────────────────┘

Multiple locations (scroll → reveal next):
1. Obsidian Temple
2. Crimson Wastes
3. Shadow Forest
4. The Abyss
```

**Interactions:**
- Mouse parallax (layers shift based on cursor)
- Scroll-depth parallax (faster/slower layers)
- Card appears on scroll-into-view
- Hover card = background tints / brightens slightly

**Technical:**
- Multiple background layers (3–5)
- GSAP parallax with ScrollTrigger
- Canvas-based fog effects
- Mouse event listener for secondary parallax

---

### 5. **MEDIA [Dynamic Gallery]** ⏱️ 25-35s scroll
**Goal:** Showcase cinematic visuals, gameplay clips, key art.

**Flow:**
```
Heading: "Captured Moments"

Media grid (masonry-style):
┌─────────┬──────────────┐
│ Video 1 │ Screenshot 1 │
│  [Play] │              │
├─────────┼──────────────┤
│Clip 2   │ Clip 3       │
└─────────┴──────────────┘

Each item on scroll-into-view:
- Fade in from blur
- Scale 0.8 → 1
- Stagger timing (0.1s apart)

Click/Hover:
- Play icon appears
- Click = full-screen video or lightbox

Mobile:
- Single column
- Touch-friendly size
- Play overlay always visible
```

**Interactions:**
- Scroll-in animations (fade + scale)
- Hover = brightness increase + play button glow
- Click = modal video player or lightbox
- Keyboard: ESC to close modal

**Technical:**
- Lazy-load images + video thumbnails
- Video modal with custom player
- Lightbox library OR custom React modal
- Responsive masonry layout (CSS Grid)

---

### 6. **FEATURES [Text + Icons]** ⏱️ 15-20s scroll
**Goal:** Highlight gameplay pillars and technical achievements.

**Flow:**
```
Heading: "Built for Mastery"

Feature cards (3 columns, each with icon + text):
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ ⚔️ Combat    │ │ 🗺️ Exploration│ │ 📖 Narrative │
│ Deep, skill- │ │ Hidden zones, │ │ Choice-driven│
│ based action │ │ secrets await │ │ story arcs   │
└──────────────┘ └──────────────┘ └──────────────┘

On scroll-into-view:
- Icon scales in (bounce ease)
- Text fades + slides up
- Stagger per card (0.15s apart)

Background:
- Subtle glowing circles
- Animated particle accents
```

**Interactions:**
- Scroll-in animations
- Hover card = icon glows + slight scale
- Mobile: no hover, animations on view

**Technical:**
- Flex grid layout
- Icon SVG or image
- GSAP scale + opacity animations
- Particle system in background

---

### 7. **CALL-TO-ACTION [Download + Social]** ⏱️ 5-10s scroll
**Goal:** Drive action + community connection.

**Flow:**
```
Heavy emphasis section (full-bleed dark):

"COMING SOON — WISHLIST ON STEAM"

Button group (centered):
┌─────────────────────────────┐
│  [Wishlist Button]          │  (red + glow)
│  Platform icons below       │
│  (PlayStation, Switch, PC)  │
└─────────────────────────────┘

Optional newsletter signup:
Email input + subscribe button

Social links:
Twitter | Discord | YouTube | TikTok
```

**Interactions:**
- Button hover = scale + glow increase
- Wishlist click = external link (Steam)
- Newsletter input focus = underline glow
- Social icons = color on hover

**Technical:**
- Form validation (email)
- Button states (hover, active, disabled)
- External link tracking (optional analytics)
- Responsive button sizing

---

### 8. **FOOTER [Credits & Info]** ⏱️ Static
**Goal:** Legal, credits, contact.

**Flow:**
```
Studio name + tagline
Links: Contact | Privacy | Terms
Credits: Art, Music, Dev team
Copyright notice
```

**Style:** Minimal, aligned with hero (dark + subtle accent color)

---

## 🎬 Animation Strategy (AWards Competitive)

### **Scroll Trigger Patterns**
1. **Fade + Scale:** Standard reveal (opacity 0→1, scale 0.8→1)
2. **Slide + Fade:** Direction-based (start: x-axis offset, opacity 0)
3. **Stagger:** Per-child timing offset (0.1–0.15s apart)
4. **Parallax:** Background/foreground layers move at different speeds
5. **Clip-path:** Circle/polygon reveal (e.g., character cards)

### **Micro-interactions**
- Hover glow (box-shadow + color shift)
- Button ripple on click (custom or library)
- Icon rotation/bounce on enter
- Text underline on hover (gradual)

### **Transition Smoothness**
- Ease functions: `power2.out`, `back.out(1.5)`, `elastic.out`
- Durations: 0.6–1s for entrance, 0.3s for micro
- Scrub ScrollTrigger for linked animations (parallax)

---

## 📱 Responsive Behavior

### **Desktop (1024px+)**
- Full hero pinned scroll
- 3-column character grid
- Parallel background layers active
- Mouse parallax enabled
- Full-resolution images

### **Tablet (768–1023px)**
- Hero pinned, slightly shorter
- 2-column character grid
- Simplified parallax (fewer layers)
- Touch-optimized buttons
- Optimized image sizes

### **Mobile (< 768px)**
- Hero adapted (text smaller, video cover)
- Single-column layout everywhere
- Simplified animations (fewer layers, shorter durations)
- Touch interactions only (no hover)
- Simplified parallax (1–2 layers max)
- Lazy-load all images/video
- Reduced particle counts

---

## ⚡ Performance Strategy

### **Critical:**
1. **Video optimization:**
   - Use WebM (VP9) for modern browsers + MP4 fallback
   - Compress video (target: 10–15MB for hero)
   - Lazy-load non-hero videos
   - Never autoplay with audio; require user gesture

2. **Image optimization:**
   - Use AVIF/WebP with PNG fallback
   - Srcset for responsive images
   - Lazy-load below-fold images
   - SVG for icons

3. **Animation optimization:**
   - Will-change on frequently animated elements
   - Backface-visibility: hidden for 3D transforms
   - Avoid layout shifts (use transform, not top/left)
   - Reduce particle counts on mobile

4. **Bundle size:**
   - GSAP is already included (good)
   - ScrollTrigger plugin only
   - Tree-shake unused components
   - Code-split modals if needed

### **Monitoring:**
- Largest Contentful Paint (LCP): target < 2.5s
- First Input Delay (FID): target < 100ms
- Cumulative Layout Shift (CLS): target < 0.1

---

## 🎯 Accessibility Features

1. **Reduced motion:**
   - `@media (prefers-reduced-motion)` disables animations
   - Scroll still works, but no GSAP tweens

2. **Keyboard navigation:**
   - Tab through interactive elements (buttons, links, modals)
   - Enter/Space to activate
   - ESC to close modals
   - Visible focus indicators

3. **ARIA & Semantics:**
   - `<button>` for interactive elements
   - `<nav>` for footer links
   - `aria-label` for icon buttons
   - Video `<track>` for captions (optional but nice)

4. **Color contrast:**
   - Title text on dark background: high contrast
   - Red accent on black: meets WCAG AA
   - Alt text for all imagery

5. **Focus management:**
   - Modal opens → focus trap inside modal
   - Modal closes → focus returns to trigger button

---

## 📊 Expected Scroll Depth / Time

- **Total scroll time (slow scroll):** 2–3 minutes
- **Total page height:** ~6000–7000px (desktop)
- **Sections:** 8 main sections + footer
- **Pin points:** Hero (8–10s), maybe 1 more for emphasis section

---

## 🏆 AWwards Competitive Checklist

- ✅ Seamless scroll experience (no multi-page nav friction)
- ✅ Cinematic choreography (GSAP + ScrollTrigger mastery)
- ✅ Responsive design (mobile first, 60fps on low-end)
- ✅ Accessibility baseline (reduced motion, keyboard nav)
- ✅ Performance optimized (lazy-load, image compression, bundle size)
- ✅ Unique interaction paradigm (parallax + character relationships)
- ✅ Audio integration (immersive, controllable)
- ✅ Narrative progression (story revealed through scroll)
- ⚠️ Interactive element (future: playable snippet or canvas experiment)
- ⚠️ Case study / credits (hidden or minimal footer callout)

---

## 🛠️ Component Structure (React Skeleton)

```
Landing.jsx (main page)
├── HeroSection.jsx
│   ├── Video
│   ├── MesmerizingLogo
│   ├── Audio controls
│   └── Particles
├── LoreSection.jsx
│   ├── Story beats (ScrollReveal children)
│   └── Background parallax
├── CharactersSection.jsx
│   ├── CharacterCard.jsx (map over array)
│   ├── RelationshipCanvas
│   └── CharacterModal.jsx (detailed view)
├── WorldSection.jsx
│   ├── ParallaxLayers
│   ├── LocationCard.jsx (map)
│   └── AtmosphericFog
├── MediaSection.jsx
│   ├── MediaGrid.jsx (masonry)
│   ├── MediaItem.jsx
│   └── VideoModal.jsx (lightbox)
├── FeaturesSection.jsx
│   ├── FeatureCard.jsx (map)
│   └── Background particles
├── CTASection.jsx
│   ├── WishlistButton
│   ├── NewsletterSignup
│   └── SocialLinks
└── Footer.jsx
```

---

## 🎨 Design Principles Summary

1. **Cinematic first** — every scroll beat is intentional and paced like a game trailer
2. **Dark & dramatic** — black canvas with crimson accents (game-studio standard)
3. **Motion = storytelling** — animations reveal narrative, not just decorate
4. **Mobile-first polish** — animations adapt, but core experience is always great
5. **Respect attention** — no auto-play video with audio, modal focus traps, clear CTAs
6. **Performance obsessed** — lazy-load everything, compress aggressively, 60fps always

---

## Next Steps

→ **Review & iterate** on this concept (adjust sections, shuffle order, add/remove elements)
→ **Build component skeleton** (create React component files with placeholder content)
→ **Implement animations** (scroll triggers, micro-interactions, transitions)
→ **Optimize & ship** (performance profiling, accessibility audit, deployment)

