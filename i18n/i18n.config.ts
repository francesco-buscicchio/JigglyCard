// I testi stanno in i18n/locales/<codice>.json e si caricano su richiesta
// da soli: qui restano solo le opzioni di vue-i18n.
export default defineI18nConfig(() => ({
  legacy: false,
  locale: "it",
}));
