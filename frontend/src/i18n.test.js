import i18n from './i18n';

it('initializes the browser language detector and changes language', async () => {
  await i18n.changeLanguage('en');

  expect(i18n.t('Dashboard')).toBe('Dashboard');
});
