module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        glam: {
          rose: '#e96f97',
          blush: '#f8c8d8',
          nude: '#e8d5c5',
          ice: '#fbf8f9',
          lilac: '#c9b7ff',
          black: '#171114',
          gold: '#d8b46a'
        }
      },
      boxShadow: {
        glam: '0 24px 70px rgba(233, 111, 151, .18)',
        'glam-soft': '0 18px 44px rgba(23, 17, 20, .10)'
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
