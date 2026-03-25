import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary:   { DEFAULT: '#4F46E5', hover: '#4338CA', light: '#EEF2FF' },
        secondary: { DEFAULT: '#7C3AED', hover: '#6D28D9' },
        success:   { DEFAULT: '#10B981', light: '#ECFDF5' },
        warning:   { DEFAULT: '#F59E0B', light: '#FFFBEB' },
        danger:    { DEFAULT: '#EF4444', light: '#FEF2F2' },
        neutral: {
          50:  '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans:    ["'IBM Plex Sans'", 'system-ui', 'sans-serif'],
        arabic:  ["'IBM Plex Sans Arabic'", 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3rem',    { lineHeight: '1.15', fontWeight: '700' }],
        'display-lg': ['2.25rem', { lineHeight: '1.2',  fontWeight: '700' }],
        'heading-xl': ['1.875rem',{ lineHeight: '1.25', fontWeight: '600' }],
        'heading-lg': ['1.5rem',  { lineHeight: '1.33', fontWeight: '600' }],
        'heading-md': ['1.25rem', { lineHeight: '1.4',  fontWeight: '600' }],
        'body-lg':    ['1.125rem',{ lineHeight: '1.75' }],
        'body-md':    ['1rem',    { lineHeight: '1.5'  }],
        'body-sm':    ['0.875rem',{ lineHeight: '1.5'  }],
        'label':      ['0.75rem', { lineHeight: '1',   fontWeight: '500', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        'sm':   '0.25rem',
        DEFAULT:'0.5rem',
        'md':   '0.75rem',
        'lg':   '1rem',
        'xl':   '1.5rem',
        'full': '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
