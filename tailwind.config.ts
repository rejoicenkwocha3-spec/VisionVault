import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#FAFAFA', surface: '#F0F0F0', ink: '#1A1A1A', muted: '#5C5C5C',
        line: '#DCDCDC', lime: { DEFAULT: '#A6E40E', hover: '#95CD0C' },
        mist: '#ECEFF2', sand: '#DADAD2', plum: '#1D1626', night: '#252A29',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { card: '24px' },
      maxWidth: { frame: '1440px' },
    },
  },
  plugins: [],
};
export default config;
