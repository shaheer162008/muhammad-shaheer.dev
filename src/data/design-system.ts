export interface ColorSwatch {
  name: string;
  hex: string;
  description: string;
  swatchColor: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface AgentRule {
  number: string;
  text: string;
}

export const colorSwatches: ColorSwatch[] = [
  {
    name: "Background",
    hex: "#08090A",
    description: "Page background. Near black, never pure #000.",
    swatchColor: "#08090A",
  },
  {
    name: "Surface",
    hex: "#101113",
    description: "Cards, inputs.",
    swatchColor: "#101113",
  },
  {
    name: "Surface deep",
    hex: "#0D0E10",
    description: "Terminal and code blocks.",
    swatchColor: "#0D0E10",
  },
  {
    name: "Border",
    hex: "#222428",
    description: "Card and divider lines.",
    swatchColor: "#222428",
  },
  {
    name: "Border strong",
    hex: "#2C2E33",
    description: "Tags, inputs, outlined buttons (#33363B on hover-less outlines).",
    swatchColor: "#2C2E33",
  },
  {
    name: "Text primary",
    hex: "#F5F5F4",
    description: "Headings and key values.",
    swatchColor: "#F5F5F4",
  },
  {
    name: "Text body",
    hex: "#A3A3A8",
    description: "Paragraphs and descriptions.",
    swatchColor: "#A3A3A8",
  },
  {
    name: "Text label",
    hex: "#C9C9CE",
    description: "Tags, terminal text, secondary emphasis.",
    swatchColor: "#C9C9CE",
  },
  {
    name: "Text muted",
    hex: "#8A8A91",
    description: "Dates, footer, captions. Passes 4.5:1 on background.",
    swatchColor: "#8A8A91",
  },
  {
    name: "Accent",
    hex: "#B6FF3B",
    description: "The only brand color: CTAs, labels, highlights, hover.",
    swatchColor: "#B6FF3B",
  },
  {
    name: "Accent ink",
    hex: "#08090A",
    description: "Text and icons placed on accent.",
    swatchColor: "#08090A",
  },
  {
    name: "Ticker dim",
    hex: "#3A3C42",
    description: "Decorative marquee text only. Low contrast, never for real content.",
    swatchColor: "#3A3C42",
  },
];

export const typographySpecs: SpecRow[] = [
  {
    label: "DISPLAY / H1",
    value: "Space Grotesk 700 · clamp(44px, 9vw, 112px) · line-height .95 · letter-spacing -.045em",
  },
  {
    label: "H2",
    value: "Space Grotesk 600 · clamp(32px, 5vw, 52px) · line-height 1.05 · letter-spacing -.03em",
  },
  {
    label: "H3 / CARD TITLE",
    value: "Space Grotesk 600 · 24 to 36px · letter-spacing -.02em",
  },
  {
    label: "STAT NUMBER",
    value: "Space Grotesk 700 · clamp(34px, 9vw, 56px) · letter-spacing -.03em",
  },
  {
    label: "BODY",
    value: "Inter 400 · 16px · line-height 1.65 · color #A3A3A8",
  },
  {
    label: "LEAD PARAGRAPH",
    value: "Inter 400 · 19 to 20px · max-width 640 to 720px",
  },
  {
    label: "BUTTON / NAV",
    value: "Inter 500 · 14 to 15px",
  },
  {
    label: "LABEL (MONO)",
    value: "JetBrains Mono 400 · 12px · uppercase · letter-spacing .12em · accent color",
  },
  {
    label: "LOAD FROM",
    value: "Google Fonts: Space Grotesk 500;600;700, Inter 400;500, JetBrains Mono 400;500",
  },
];

export const layoutSpecs: SpecRow[] = [
  {
    label: "CONTAINER",
    value: "max-width 1200px (1100px on inner pages), side padding 32px, centered",
  },
  {
    label: "SECTION GAP",
    value: "120px between sections, 64 to 96px inside hero",
  },
  {
    label: "GRID",
    value: "auto-fit, minmax(min(100%, 280px), 1fr), gap 20px",
  },
  {
    label: "CARD",
    value: "radius 20px · padding 32px (24px small, 44px featured) · 1px border #222428 · gap 12 to 14px",
  },
  {
    label: "PILL",
    value: "radius 999px (tags, buttons, badges)",
  },
  {
    label: "BUTTON HEIGHT",
    value: "48px minimum touch target",
  },
  {
    label: "LARGE CTA BLOCK",
    value: "radius 32px, accent background, padding clamp(32px, 6vw, 80px)",
  },
];

export const motionSpecs: SpecRow[] = [
  {
    label: "HERO BACKGROUND",
    value: "Subtle full-bleed image at 15% opacity with fade-to-transparent gradient at bottom. Dark/lime palette preserved.",
  },
  {
    label: "HERO TYPEWRITER",
    value: "Three sentences type and erase character-by-character in fixed-height lines. Pauses on hover, focus, hidden tab, and reduced motion. Screen readers get one static sentence.",
  },
  {
    label: "HERO ENTRANCE",
    value: "Badge/location → headline → paragraph + buttons → stats. Stat values stagger-fade on first load; 3+ and 2 count up once. Numeric highlights use the single lime accent; reduced motion is respected.",
  },
  {
    label: "CARD HOVER",
    value: "translateY(-4px), border #B6FF3B, shadow 0 14px 44px rgba(182,255,59,.12), 250ms",
  },
  {
    label: "BUTTON HOVER",
    value: "translateY(-2px), shadow 0 10px 30px rgba(182,255,59,.25), 200ms",
  },
  {
    label: "TAG HOVER",
    value: "background and border #B6FF3B, text #08090A",
  },
  {
    label: "NAV LINK",
    value: "2px accent underline grows from 0 to 100% width on hover, 250ms",
  },
  {
    label: "CURSOR",
    value: "Blinking block, 1s steps(1) infinite",
  },
  {
    label: "TICKER",
    value: "translateX 0 to -50%, 30s linear infinite, pauses on hover",
  },
  {
    label: "ACCORDION",
    value: "Plus icon rotates 45deg when open, 200ms",
  },
];

export const agentRules: AgentRule[] = [
  {
    number: "01",
    text: "Dark only. One accent (#B6FF3B). Never add a second brand color or gradients.",
  },
  {
    number: "02",
    text: "Headings Space Grotesk with tight negative tracking, body Inter, every small label JetBrains Mono uppercase.",
  },
  {
    number: "03",
    text: "Highlight one phrase per headline in accent color, never a whole headline.",
  },
  {
    number: "04",
    text: "Use real content only. Unknown facts stay as [ADD: ...] placeholders.",
  },
  {
    number: "05",
    text: "No emoji. Icons are simple inline SVG strokes.",
  },
  {
    number: "06",
    text: "Interactive elements are real a, button, input, details elements, minimum 48px tall.",
  },
  {
    number: "07",
    text: "Body text must keep 4.5:1 contrast on #08090A. #3A3C42 is decorative only.",
  },
  {
    number: "08",
    text: "Pages must stay fluid: grids use auto-fit with min(100%, N px), no fixed widths on content.",
  },
];

export const copyPasteTokensCss = `/* design tokens */
:root {
  --bg: #08090A; --surface: #101113; --surface-deep: #0D0E10;
  --border: #222428; --border-strong: #2C2E33;
  --text: #F5F5F4; --text-body: #A3A3A8; --text-label: #C9C9CE; --text-muted: #8A8A91;
  --accent: #B6FF3B; --accent-ink: #08090A;
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius-card: 20px; --radius-pill: 999px; --radius-cta: 32px;
}`;
