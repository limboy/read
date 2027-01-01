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

  // YouTube only plays inside pages from the web (error 153), so in the app its videos
  // open in the browser, like any link to another site.
  addEventListener(
    'click',
    (event) => {
      const video = event.target.closest?.('lite-youtube');
      if (!video) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const start = video.getAttribute('videostartat');
      const id = encodeURIComponent(video.getAttribute('videoid'));
      location.href = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`;
    },
    true,
  );

  // What is read aloud, one passage each. Code, tables, formulas and notes are not.
  const BLOCKS = 'h1, h2, h3, h4, h5, h6, p, li, blockquote, dt, dd, figcaption';
  const UNREAD =
    'pre, table, .footnotes, .byline, .diagram, .tweet-footer, [data-demo], [aria-hidden="true"]';
  const UNREAD_INLINE =
    `${BLOCKS}, ${UNREAD}, .katex, sup:has([data-footnote-ref]), script, style, button, audio, video, iframe`;
  let passages = [];
  let marked;

  function spoken(block) {
    const copy = block.cloneNode(true);
    copy.querySelectorAll(UNREAD_INLINE).forEach((el) => el.remove());
    copy.querySelectorAll('br').forEach((el) => el.replaceWith(' '));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  }

  const inSight = (el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  };

  window.readerApp = {
    /** The passages shown in a language, 'en' or 'zh', or in any for ''. */
    passages(lang) {
      passages = [...document.querySelectorAll('.prose[lang]')]
        .filter((prose) => prose.lang.startsWith(lang) && prose.checkVisibility())
        .flatMap((prose) =>
          [...prose.querySelectorAll(BLOCKS)]
            .filter((el) => !el.closest(UNREAD) && el.checkVisibility())
            .map((el) => ({ el, text: spoken(el), lang: prose.lang })),
        )
        .filter(({ text }) => /[\p{L}\p{N}]/u.test(text));
      return {
        list: passages.map(({ text, lang }) => ({ text, lang })),
        start: scrollY < 8 ? 0 : passages.findIndex(({ el }) => el.getBoundingClientRect().bottom > 0),
      };
    },
    /** Marks the passage being read, none for -1, and keeps it in sight unless the reader
        scrolled away from the one before. */
    mark(index) {
      const followed = !marked || inSight(marked);
      marked?.classList.remove('being-read');
      marked = passages[index]?.el;
      if (!marked) return;
      marked.classList.add('being-read');
      const { top, bottom } = marked.getBoundingClientRect();
      if (followed && (top < 0 || bottom > innerHeight * 0.85)) {
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const tall = bottom - top > innerHeight * 0.7;
        marked.scrollIntoView({ block: tall ? 'start' : 'center', behavior: still ? 'auto' : 'smooth' });
      }
    },
    /** Presses the page's own, hidden switch, so that it keeps the place in the text. */
    setView(index) {
      const groups = document.querySelectorAll('[role="group"][aria-label="Language"]');
      [...groups].find((group) => group.children.length === 3)?.children[index]?.click();
    },
  };
})();
