/**
 * Stoic Theme Configuration
 * Classical Greek/Roman aesthetic with cinematic styling
 */

export const StoicTheme = {
  colors: {
    primary: "#8B7355", // Warm bronze/tan
    secondary: "#D4AF37", // Gold accent
    accent: "#C0A080", // Light bronze
    dark: "#2C2416", // Deep charcoal
    light: "#F5F1ED", // Cream/off-white
    muted: "#6B5D52", // Muted brown
  },
  fonts: {
    display: "Playfair Display", // Elegant serif for titles
    body: "Lora", // Readable serif for body text
    mono: "JetBrains Mono", // Monospace for code/accents
  },
  shadows: {
    soft: "0 4px 12px rgba(0, 0, 0, 0.15)",
    medium: "0 8px 24px rgba(0, 0, 0, 0.25)",
    deep: "0 16px 48px rgba(0, 0, 0, 0.35)",
  },
  animations: {
    // Durations in frames (at 30fps)
    fast: 15, // 0.5s
    normal: 30, // 1s
    slow: 60, // 2s
    verySlow: 120, // 4s
  },
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
    xxl: 64,
  },
};

export const StoicGradients = {
  ancientStone: "linear-gradient(135deg, #8B7355 0%, #D4AF37 50%, #8B7355 100%)",
  marbleLight: "linear-gradient(180deg, #F5F1ED 0%, #E8E3DC 100%)",
  marbleDark: "linear-gradient(180deg, #2C2416 0%, #1A1410 100%)",
  bronzeToGold: "linear-gradient(90deg, #8B7355 0%, #D4AF37 100%)",
};

export const StoicTransitions = {
  fade: {
    duration: 30,
    easing: "easeInOutQuad",
  },
  slideUp: {
    duration: 45,
    easing: "easeOutCubic",
  },
  dissolve: {
    duration: 60,
    easing: "easeInOutQuad",
  },
};

/**
 * Ken Burns effect presets for cinematic image movement.
 * `duration` is a fallback reference only — KenBurnsImage uses the actual
 * scene duration at runtime so each preset works at any length.
 */
export const KenBurnsPresets = {
  subtleZoomIn: {
    startScale: 1.0,
    endScale: 1.08,
    startX: 0,
    endX: 0,
    startY: 0,
    endY: 0,
  },
  mediumZoomIn: {
    startScale: 1.0,
    endScale: 1.12,
    startX: 0,
    endX: 0,
    startY: 0,
    endY: 0,
  },
  zoomInPan: {
    startScale: 1.0,
    endScale: 1.15,
    startX: -3,
    endX: 3,
    startY: 0,
    endY: 0,
  },
  zoomOut: {
    startScale: 1.1,
    endScale: 1.0,
    startX: 0,
    endX: 0,
    startY: 0,
    endY: 0,
  },
  dramaticZoomIn: {
    startScale: 1.0,
    endScale: 1.25,
    startX: 0,
    endX: 0,
    startY: 0,
    endY: 0,
  },
  gentlePanRight: {
    startScale: 1.08,
    endScale: 1.12,
    startX: -2,
    endX: 2,
    startY: 0,
    endY: 0,
  },
  gentlePanLeft: {
    startScale: 1.08,
    endScale: 1.12,
    startX: 2,
    endX: -2,
    startY: 0,
    endY: 0,
  },
};

/**
 * Typography presets for different text elements
 */
export const TypographyPresets = {
  heroTitle: {
    fontSize: 72,
    fontFamily: StoicTheme.fonts.display,
    fontWeight: 700,
    color: StoicTheme.colors.light,
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: 48,
    fontFamily: StoicTheme.fonts.display,
    fontWeight: 400,
    color: StoicTheme.colors.secondary,
    lineHeight: 1.4,
  },
  body: {
    fontSize: 32,
    fontFamily: StoicTheme.fonts.body,
    fontWeight: 400,
    color: StoicTheme.colors.light,
    lineHeight: 1.6,
  },
  caption: {
    fontSize: 20,
    fontFamily: StoicTheme.fonts.body,
    fontWeight: 300,
    color: StoicTheme.colors.muted,
    lineHeight: 1.5,
  },
};
