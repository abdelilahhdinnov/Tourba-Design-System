// Tourba tokens for React Native — generated from tokens/tokens.json by scripts/build-native.mjs.
// Do not edit by hand: edit tokens.json, then `npm run tokens`.

/** Colours, named as in Figma and the web classes: color['text-primary'], color['bg-brand-solid']. */
export const color = {
  "text-primary": "#181d27",
  "text-secondary": "#414651",
  "text-secondary_hover": "#252b37",
  "text-tertiary": "#535862",
  "text-tertiary_hover": "#414651",
  "text-quaternary": "#717680",
  "text-white": "#ffffff",
  "text-disabled": "#717680",
  "text-placeholder": "#717680",
  "text-placeholder_subtle": "#d5d7da",
  "text-brand-secondary": "#0e4d39",
  "text-brand-tertiary": "#116646",
  "text-error-primary": "#d92d20",
  "text-error-primary_hover": "#b42318",
  "text-warning-primary": "#dc6803",
  "text-success-primary": "#079455",
  "border-primary": "#d5d7da",
  "border-secondary": "#e9eaeb",
  "border-secondary_alt": "#00000014",
  "border-disabled": "#d5d7da",
  "border-disabled_subtle": "#e9eaeb",
  "border-brand": "#158053",
  "border-brand_alt": "#116646",
  "border-error": "#f04438",
  "border-error_subtle": "#fda29b",
  "fg-secondary": "#414651",
  "fg-quaternary": "#a4a7ae",
  "fg-quaternary_hover": "#717680",
  "fg-white": "#ffffff",
  "fg-disabled": "#a4a7ae",
  "fg-disabled_subtle": "#d5d7da",
  "fg-brand-primary": "#116646",
  "fg-brand-primary_alt": "#116646",
  "fg-brand-secondary": "#158053",
  "fg-error-secondary": "#f04438",
  "fg-warning-secondary": "#f79009",
  "fg-success-secondary": "#17b26a",
  "bg-primary": "#ffffff",
  "bg-primary_alt": "#ffffff",
  "bg-primary_hover": "#fafafa",
  "bg-primary-solid": "#0a0d12",
  "bg-secondary": "#fafafa",
  "bg-secondary_subtle": "#fdfdfd",
  "bg-secondary-solid": "#535862",
  "bg-tertiary": "#f5f5f5",
  "bg-quaternary": "#e9eaeb",
  "bg-active": "#fafafa",
  "bg-disabled": "#f5f5f5",
  "bg-disabled_subtle": "#fafafa",
  "bg-overlay": "#0a0d12",
  "bg-brand-primary_alt": "#e1f7ec",
  "bg-brand-secondary": "#c2f0db",
  "bg-brand-solid": "#116646",
  "bg-brand-solid_hover": "#0e4d39",
  "bg-brand-section": "#0b382c",
  "bg-error-primary": "#fef3f2",
  "bg-error-secondary": "#fee4e2",
  "bg-error-solid": "#d92d20",
  "bg-error-solid_hover": "#b42318",
  "bg-warning-secondary": "#fef0c7",
  "bg-warning-solid": "#dc6803",
  "bg-success-secondary": "#dcfae6",
  "bg-success-solid": "#079455",
  "button-primary-bg": "#158053",
  "button-primary-bg_hover": "#116646",
  "tooltip-supporting-text": "#d5d7da",
  "toggle-button-fg_disabled": "#fafafa",
  "toggle-border": "#d5d7da",
  "slider-handle-bg": "#ffffff",
  "slider-handle-border": "#116646",
  "featured-icon-light-fg-brand": "#116646",
  "featured-icon-light-fg-gray": "#717680",
  "featured-icon-light-fg-error": "#d92d20",
  "featured-icon-light-fg-warning": "#dc6803",
  "featured-icon-light-fg-success": "#079455",
  "avatar-bg-neutral": "#e0e0e0",
  "focus-ring": "#158053",
  "focus-ring-error": "#f04438",
  "utility-gray-50": "#fafafa",
  "utility-gray-100": "#f5f5f5",
  "utility-gray-200": "#e9eaeb",
  "utility-gray-400": "#a4a7ae",
  "utility-gray-500": "#717680",
  "utility-gray-700": "#414651",
  "utility-brand-50": "#e1f7ec",
  "utility-brand-100": "#c2f0db",
  "utility-brand-200": "#9ee7c7",
  "utility-brand-400": "#45c48e",
  "utility-brand-500": "#158053",
  "utility-brand-700": "#0e4d39",
  "utility-error-50": "#fef3f2",
  "utility-error-100": "#fee4e2",
  "utility-error-200": "#fecdca",
  "utility-error-400": "#f97066",
  "utility-error-500": "#f04438",
  "utility-error-700": "#b42318",
  "utility-warning-50": "#fffaeb",
  "utility-warning-100": "#fef0c7",
  "utility-warning-200": "#fedf89",
  "utility-warning-400": "#fdb022",
  "utility-warning-500": "#f79009",
  "utility-warning-700": "#b54708",
  "utility-success-50": "#ecfdf3",
  "utility-success-100": "#dcfae6",
  "utility-success-200": "#abefc6",
  "utility-success-400": "#47cd89",
  "utility-success-500": "#17b26a",
  "utility-success-700": "#067647",
  "utility-blue-50": "#eff8ff",
  "utility-blue-100": "#d1e9ff",
  "utility-blue-200": "#b2ddff",
  "utility-blue-400": "#53b1fd",
  "utility-blue-500": "#2e90fa",
  "utility-blue-700": "#175cd3",
  "utility-orange-50": "#fef6ee",
  "utility-orange-100": "#fdead7",
  "utility-orange-200": "#f9dbaf",
  "utility-orange-400": "#f38744",
  "utility-orange-500": "#ef6820",
  "utility-orange-700": "#b93815"
} as const;
export type ColorToken = keyof typeof color;

/** Spacing steps for padding, margin and gap (dp). Only 1, 2, 3, 4, 6, 8, 12, 20 exist. */
export const space = {
  "1": 4,
  "2": 8,
  "3": 12,
  "4": 16,
  "6": 24,
  "8": 32,
  "12": 48,
  "20": 80
} as const;
export type SpaceToken = keyof typeof space;

/** Corner radii (dp): sm tags and checkboxes, md controls, lg cards, xl modals, full pills. */
export const radius = {
  "sm": 4,
  "md": 8,
  "lg": 16,
  "xl": 24,
  "full": 9999
} as const;
export type RadiusToken = keyof typeof radius;

/** Type sizes: fontSize, lineHeight and letterSpacing (dp). Pick the weight with font(). */
export const text = {
  "display-2xl": {
    "fontSize": 72,
    "lineHeight": 90,
    "letterSpacing": -1.44
  },
  "display-xl": {
    "fontSize": 60,
    "lineHeight": 72,
    "letterSpacing": -1.2
  },
  "display-lg": {
    "fontSize": 48,
    "lineHeight": 60,
    "letterSpacing": -0.96
  },
  "display-md": {
    "fontSize": 36,
    "lineHeight": 44,
    "letterSpacing": -0.72
  },
  "display-sm": {
    "fontSize": 30,
    "lineHeight": 38
  },
  "display-xs": {
    "fontSize": 24,
    "lineHeight": 32
  },
  "xl": {
    "fontSize": 20,
    "lineHeight": 30
  },
  "lg": {
    "fontSize": 18,
    "lineHeight": 28
  },
  "md": {
    "fontSize": 16,
    "lineHeight": 24
  },
  "sm": {
    "fontSize": 14,
    "lineHeight": 20
  },
  "xs": {
    "fontSize": 12,
    "lineHeight": 18
  }
} as const;
export type TextToken = keyof typeof text;

/** Shadows as iOS shadow props plus Android elevation. */
export const shadow = {
  "xs": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 1
    },
    "shadowOpacity": 0.05,
    "shadowRadius": 1,
    "elevation": 1
  },
  "xs-skeuomorphic": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 1
    },
    "shadowOpacity": 0.05,
    "shadowRadius": 1,
    "elevation": 1
  },
  "sm": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 1
    },
    "shadowOpacity": 0.1,
    "shadowRadius": 1.5,
    "elevation": 2
  },
  "md": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 4
    },
    "shadowOpacity": 0.1,
    "shadowRadius": 3,
    "elevation": 4
  },
  "lg": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 12
    },
    "shadowOpacity": 0.08,
    "shadowRadius": 8,
    "elevation": 8
  },
  "xl": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 20
    },
    "shadowOpacity": 0.08,
    "shadowRadius": 12,
    "elevation": 12
  },
  "2xl": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 24
    },
    "shadowOpacity": 0.18,
    "shadowRadius": 24,
    "elevation": 16
  },
  "3xl": {
    "shadowColor": "#0a0d12",
    "shadowOffset": {
      "width": 0,
      "height": 32
    },
    "shadowOpacity": 0.14,
    "shadowRadius": 32,
    "elevation": 24
  }
} as const;
export type ShadowToken = keyof typeof shadow;

/** The same shadows as CSS strings, for the boxShadow style (React Native 0.76+, New Architecture). */
export const boxShadow = {
  "xs": "0 1px 2px 0 rgb(10 13 18 / 0.05)",
  "xs-skeuomorphic": "0 1px 2px 0 rgb(10 13 18 / 0.05), inset 0 -2px 0 0 rgb(10 13 18 / 0.05), inset 0 0 0 1px rgb(10 13 18 / 0.18)",
  "sm": "0 1px 3px 0 rgb(10 13 18 / 0.1), 0 1px 2px -1px rgb(10 13 18 / 0.1)",
  "md": "0 4px 6px -1px rgb(10 13 18 / 0.1), 0 2px 4px -2px rgb(10 13 18 / 0.06)",
  "lg": "0 12px 16px -4px rgb(10 13 18 / 0.08), 0 4px 6px -2px rgb(10 13 18 / 0.03), 0 2px 2px -1px rgb(10 13 18 / 0.04)",
  "xl": "0 20px 24px -4px rgb(10 13 18 / 0.08), 0 8px 8px -4px rgb(10 13 18 / 0.03), 0 3px 3px -1.5px rgb(10 13 18 / 0.04)",
  "2xl": "0 24px 48px -12px rgb(10 13 18 / 0.18), 0 4px 4px -2px rgb(10 13 18 / 0.04)",
  "3xl": "0 32px 64px -12px rgb(10 13 18 / 0.14), 0 5px 5px -2.5px rgb(10 13 18 / 0.04)"
} as const;

/** Motion: easing as cubic-bezier control points (for Easing.bezier) and durations in ms. */
export const motion = {
  "easing": [
    0.165,
    0.84,
    0.44,
    1
  ],
  "duration": {
    "fast": 100,
    "base": 150,
    "slow": 250
  }
} as const;

/** Screen padding and the widest content column (dp). */
export const layout = {
  "paddingMobile": 16,
  "paddingDesktop": 32,
  "maxWidth": 1280
} as const;
