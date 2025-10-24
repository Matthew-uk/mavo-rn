/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#043927',
        secondary: '#EFF1F999',
        danger: '#e74c3c',
        success: '#2ecc71',
      },
      fontFamily: {
        // Use "font-campton" in your className to apply the 'Campton-Regular' font
        montserrat: ['Montserrat-Regular', 'sans-serif'],
        'montserrat-medium': ['Montserrat-Medium', 'sans-serif'],
        'montserrat-bold': ['Montserrat-Bold', 'sans-serif'],
        'montserrat-extra-bold': ['Montserrat-ExtraBold', 'sans-serif'],
        'campton-thin': ['Campton-Thin', 'sans-serif'],
        'campton-light': ['Campton-Light', 'sans-serif'],
        'campton-regular': ['Campton-Book', 'sans-serif'],
        'campton-medium': ['Campton-Medium', 'sans-serif'],
        'campton-bold': ['Campton-Bold', 'sans-serif'],
        'campton-extra-bold': ['Campton-ExtraBold', 'sans-serif'],
        'campton-semi-bold': ['Campton-SemiBold', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
