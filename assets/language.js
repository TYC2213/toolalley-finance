(() => {
  const params = new URLSearchParams(location.search);
  const buttons = [...document.querySelectorAll('[data-select-lang]')];
  function apply(lang) {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== lang; });
    buttons.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.selectLang === lang)));
    document.querySelectorAll('a[data-internal]').forEach(el => {
      const url = new URL(el.dataset.internal, location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en');
      el.href = url.href;
    });
    const title = document.querySelector('main [data-lang="' + lang + '"] h1');
    if (title) document.title = title.textContent + ' | ToolAlley Finance';
  }
  buttons.forEach(el => el.addEventListener('click', () => {
    const lang = el.dataset.selectLang;
    const url = new URL(location.href);
    if (lang === 'en') url.searchParams.set('lang','en'); else url.searchParams.delete('lang');
    history.replaceState(null,'',url);
    apply(lang);
  }));
  apply(params.get('lang') === 'en' ? 'en' : 'zh');
})();
