import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './client/index.html',
    './client/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#111111',
        foreground: '#FFFFFF',
        card: '#1E1E1E',
        'card-foreground': '#FFFFFF',
        primary: '#7CFF00',
        'primary-foreground': '#111111',
        secondary: '#1E1E1E',
        'secondary-foreground': '#FFFFFF',
        accent: '#7CFF00',
        'accent-foreground': '#111111',
        muted: '#A9A9A9',
        'muted-foreground': '#A9A9A9',
        destructive: '#DC2626',
        'destructive-foreground': '#FFFFFF',
        border: '#333333',
        input: '#1E1E1E',
        ring: '#7CFF00',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: '16px',
        md: '12px',
        sm: '8px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '48px',
      },
    },
  },
  plugins: [],
};

export default config;
