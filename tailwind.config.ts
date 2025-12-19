import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#243B53',
          900: '#102A43',
        },
        secondary: {
          50: '#F5F5F6',
          100: '#E8E9EB',
          200: '#D1D3D8',
          300: '#B4B7BF',
          400: '#9196A1',
          500: '#6B7280',
          600: '#525966',
          700: '#3D424D',
          800: '#2B2F38',
          900: '#1C1F26',
        },
        accent: {
          50: '#F4F6F7',
          100: '#E3E8EB',
          200: '#C7D1D8',
          300: '#A3B3BE',
          400: '#7A8F9E',
          500: '#5A7184',
          600: '#4A5D6E',
          700: '#3D4B59',
          800: '#2F3A45',
          900: '#1F2830',
        },
      },
    },
  },
  plugins: [],
};

export default config;
