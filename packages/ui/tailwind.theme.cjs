// Fonte única dos tokens Tailwind: usada pelo build do pacote, pelo Storybook e pelo curso-template.
module.exports = {
  extend: {
    fontFamily: {
      // classe font-arima
      arima: ['Arima', 'cursive'],
    },
    colors: {
      // básicos
      branco: '#FFFFFF',
      preto: '#000000',
      marromClaro: '#774F06',
      laranja: '#e77b38',
      detailsFooter: '#4A90E2',
      BackgroundFooter: '#FFF3D0',

      // paleta institucional
      primary: {
        DEFAULT: '#B85C27',
        50: '#FFF9E8',
        500: '#B85C27',
        700: '#8A4220',
        foreground: '#FFFFFF',
      },

      // títulos
      tituloH1: '#448BDF',
      tituloH2: '#285C93',
      tituloH3: '#285C93',
      tituloH5: '#0C602B',
    },
    screens: {
      xss: { max: '320px' },
    },
  },
};
