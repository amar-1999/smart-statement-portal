module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    fontFamily: {
      display: ['Poppins', 'sans-serif'],
      body: ['Poppins', 'sans-serif'],
    },
    extend: {
      fontSize: {
        14: '14px',
        headingSize: '45px',
      },
      colors: {
        'validus-red': '#A3020C',
        'validus-blue': '#113293',
        'validus-blue-800': '#000055',
        'validus-blue-600': '#253b9e',
        'validus-blue-400': '#a19fff',
        'validus-blue-200': '#7f8faf',
        'validus-grey': '#A0A7B0',
        'validus-grey-200': '#969BA9',
        'validus-bg': '#F1F6F9',
        'border-grey': '#e5e7eb',

      },
      backgroundColor: {
        'validus-red': '#A3020C',
        'validus-blue': '#113293',
        'validus-blue-800': '#000055',
        'validus-blue-600': '#253b9e',
        'validus-blue-400': '#a19fff',
        'validus-blue-200': '#7f8faf',
        'validus-grey': '#A0A7B0',
        'validus-grey-200': '#969BA9',
        'validus-bg': '#F1F6F9',
        'main-bg': '#FAFBFB',
        'main-dark-bg': '#20232A',
        'secondary-dark-bg': '#33373E',
        'light-gray': '#F7F7F7',
        'half-transparent': 'rgba(0, 0, 0, 0.5)',
        'validus-blue-bg': '#002060',
        'validus-blue-bg-1': '#B3C6E7'
      },
      borderWidth: {
        1: '1px',
      },
      borderColor: {
        color: 'rgba(0, 0, 0, 0.1)',
      },
      width: {
        200: '200',
        400: '400px',
        500: '500px',
        760: '760px',
        780: '780px',
        800: '800px',
        1000: '1000px',
        1200: '1200px',
        1400: '1400px',
        '75p': '75%',
        '90p': '90%',
        '80p': '80%',
        '70p': '70%',
        '60p': '60%',
      },
      blur: {
        verySmall: '2px',
      },
      transitionProperty: {
        theme: 'background-color, border-color, color, fill, stroke',
      },
    },
  },
  plugins: [],
};
