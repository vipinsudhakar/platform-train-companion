// Switches the whole page between English and Tamil without reloading.
// HTML says what goes where: data-i18n for text, data-i18n-label for aria-label, data-station for a station name.
window.Platform = window.Platform || {};

Platform.i18n = (function () {
  const LANGUAGES = ['en', 'ta'];
  const listeners = [];
  let current = 'en';

  // Text for a key in the current language. Values fill the blanks: { minutes: 5 } replaces {minutes}.
  function t(key, values = {}) {
    const entry = Platform.strings[key];
    if (!entry) throw new Error('No text for ' + key);
    return entry[current].replace(/\{(\w+)\}/g, (_, name) => values[name]);
  }

  function stationName(code) {
    return Platform.stations[code][current];
  }

  // A shared link can carry a language. After that, whatever was chosen last on this device.
  function startingLanguage(search, saved) {
    const linked = new URLSearchParams(search).get('lang');
    return [linked, saved].find((language) => LANGUAGES.includes(language)) || 'en';
  }

  function translatePage() {
    document.documentElement.lang = current;
    for (const element of document.querySelectorAll('[data-i18n]')) {
      element.textContent = t(element.dataset.i18n);
    }
    for (const element of document.querySelectorAll('[data-i18n-label]')) {
      element.setAttribute('aria-label', t(element.dataset.i18nLabel));
    }
    for (const element of document.querySelectorAll('[data-station]')) {
      element.textContent = stationName(element.dataset.station);
    }
    for (const button of document.querySelectorAll('[data-language]')) {
      button.setAttribute('aria-pressed', button.dataset.language === current);
    }
  }

  function setLanguage(language) {
    current = language;
    Platform.storage.set('language', language);
    translatePage();
    listeners.forEach((listener) => listener());
  }

  // If the address names a language, keep it in step. Otherwise a refresh would switch back.
  function updateAddress() {
    const address = new URL(location.href);
    if (!address.searchParams.has('lang')) return;
    address.searchParams.set('lang', current);
    try {
      history.replaceState(null, '', address);
    } catch {
      // Some browsers don't allow this for a page opened as a file.
    }
  }

  // For scripts that write their own text and need to write it again in the new language
  function onChange(listener) {
    listeners.push(listener);
  }

  if (typeof document !== 'undefined') {
    for (const button of document.querySelectorAll('[data-language]')) {
      button.addEventListener('click', () => {
        setLanguage(button.dataset.language);
        updateAddress();
      });
    }
    setLanguage(startingLanguage(location.search, Platform.storage.get('language')));
  }

  return { t, stationName, startingLanguage, setLanguage, onChange, language: () => current };
})();
