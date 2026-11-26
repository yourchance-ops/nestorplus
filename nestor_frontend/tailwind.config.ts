/** @type {import('tailwindcss').Config} */
import colors from "tailwindcss/colors";
import Color from "color";

const colorUtilities =
  /(bg|text|border|ring|from|to|stroke|via)-(primary|digital|social|finance|health|pink|purple|cyan|yellow|green|red|black|white|midnight|metal|bubble-gum|gray)/
// Keep the shade and opacity pairs assembled at runtime. Tailwind scans literal classes in source.
const runtimeColorCandidates = /^(?=[\w-]+$|[\w-]+-(?:50\/80|200\/20|500\/10|500\/15|700\/20|900\/90)$)/

function generateShades(color, steps) {
  const baseColor = Color(color);
  const shades = {};
  for (let i = 0; i <= steps; i++) {
    const ratio = i / steps;
    shades[i * (1000 / steps)] = ratio < 0.5
        ? baseColor.mix(Color('white'), 1 - 2 * ratio).hex()
        : baseColor.mix(Color('black'), 2 * (ratio - 0.5)).hex();
  }
  shades[500] = color; // Ensure the base color is exactly at 500
  return shades;
}
// tailwind.config.js
export default {
  content: [
    './public/**/*.html',
    './src/**/*.{js,jsx,ts,tsx,vue}',
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      primary: generateShades('#445522', 20),
      pink: generateShades('#EF9BBF', 20),
      beige: generateShades('#E2CCC6', 20),
      health: generateShades('#e64082', 20),
      digital: generateShades('#009ABC', 20),
      social: generateShades('#54A106', 20),
      finance: generateShades('#D49900', 20),
      'midnight': '#121063',
      'metal': '#565584',
      'tahiti': '#3ab7bf',
      'silver': '#ecebff',
      'bubble-gum': '#ff77e9',
      'bermuda': '#78dcca',
      black: colors.black,
      white: colors.white,
      gray: colors.slate,
      green: generateShades('#47d625', 20),
      purple: colors.purple,
      amber: colors.amber,
      red: colors.red,
      blue: colors.blue,
      sky: colors.sky,
      rose: colors.rose,
      cyan: colors.cyan,
      lime: colors.lime,
      indigo: colors.indigo,
      yellow: colors.yellow,
      violet: colors.violet,
      fuchsia: colors.fuchsia,
      emerald: colors.emerald,
      orange: colors.orange,
    },
    extend: {
      backgroundImage: {
        'gradient-16': 'linear-gradient(16deg, var(--tw-gradient-stops))',
        'gradient-24': 'linear-gradient(24deg, var(--tw-gradient-stops))',
        'gradient-36': 'linear-gradient(36deg, var(--tw-gradient-stops))',
        'gradient-64': 'linear-gradient(64deg, var(--tw-gradient-stops))',
        'gradient-128': 'linear-gradient(128deg, var(--tw-gradient-stops))',
      },
    },
  },
  variants: {
    extend: {},
  },
  safelist: [
    { pattern: new RegExp(`${runtimeColorCandidates.source}.*${colorUtilities.source}`) },
  ],
  plugins: [],
}
