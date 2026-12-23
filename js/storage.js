// Remembers choices on this device, and runs the "Larger text" and "High contrast" buttons.
// Loaded in <head> without defer, so a saved choice is applied before the page is drawn and nothing flickers.
window.Platform = window.Platform || {};

Platform.storage = (function () {
  const PREFIX = 'platform.';

  // Storage can be switched off or full. The site still works then, it just forgets.
  function get(name) {
    try {
      return localStorage.getItem(PREFIX + name);
    } catch {
      return null;
    }
  }

  function set(name, value) {
    try {
      localStorage.setItem(PREFIX + name, value);
    } catch {
      // Nothing to do: the choice still applies to this page.
    }
  }

  return { get, set };
})();

(function displaySettings() {
  if (typeof document === 'undefined') return;

  const { get, set } = Platform.storage;
  const root = document.documentElement;
  const settings = [
    { button: 'large-text', attribute: 'data-text', on: 'large', startsOn: false },
    {
      button: 'high-contrast',
      attribute: 'data-contrast',
      on: 'high',
      startsOn: matchMedia('(prefers-contrast: more)').matches,
    },
  ];

  function apply(setting, isOn) {
    if (isOn) root.setAttribute(setting.attribute, setting.on);
    else root.removeAttribute(setting.attribute);
  }

  for (const setting of settings) {
    const saved = get(setting.button);
    apply(setting, saved === null ? setting.startsOn : saved === 'on');
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const setting of settings) {
      const button = document.getElementById(setting.button);
      button.setAttribute('aria-pressed', root.hasAttribute(setting.attribute));
      button.addEventListener('click', () => {
        const isOn = !root.hasAttribute(setting.attribute);
        apply(setting, isOn);
        button.setAttribute('aria-pressed', isOn);
        set(setting.button, isOn ? 'on' : 'off');
      });
    }
  });
})();
