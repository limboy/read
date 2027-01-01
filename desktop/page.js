// Runs in every article before the page's own scripts. The app draws the language
// switch itself, so this hides the page's (page.css) and tells the app what the page
// shows.
(() => {
  const root = document.documentElement;
  root.classList.add('in-app');
  const style = document.createElement('style');
  style.textContent = PAGE_CSS;
  root.append(style);

  const wide = matchMedia('(min-width: 64rem)');
  let last = '';

  function report() {
    const [slug = '', view = ''] = location.pathname.split('/').filter(Boolean);
    const state = { slug: decodeURIComponent(slug), view, wide: wide.matches };
    const text = JSON.stringify(state);
    if (text === last) return;
    last = text;
    window.mygo.call('Reader.Report', state);
  }

  let timer;
  const soon = () => {
    clearTimeout(timer);
    timer = setTimeout(report, 60);
  };
  const pushState = history.pushState;
  history.pushState = function (...args) {
    pushState.apply(this, args);
    soon();
  };
  addEventListener('popstate', soon);
  wide.addEventListener('change', soon);
  addEventListener('pageshow', () => {
    last = '';
    report();
  });
  document.addEventListener('DOMContentLoaded', report);

  window.readerApp = {
    /** Presses the page's own, hidden switch, so that it keeps the place in the text. */
    setView(index) {
      const groups = document.querySelectorAll('[role="group"][aria-label="Language"]');
      [...groups].find((group) => group.children.length === 3)?.children[index]?.click();
    },
  };
})();
