// Optional UI only. Articles, links and archive remain available without JS.
const search = document.querySelector('#blog-search');
if (search) {
  document.querySelector('[data-search-control]').hidden = false;
  const cards = [...document.querySelectorAll('[data-post-card]')];
  const status = document.querySelector('#search-status');
  const empty = document.querySelector('.search-empty');
  search.addEventListener('input', () => {
    const words = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const matches = words.every(word => card.dataset.search.includes(word));
      card.hidden = !matches;
      if (matches) count++;
    }
    empty.hidden = count !== 0;
    status.textContent = search.dataset.resultMessage.replace('{count}', count);
  });
}

const toc = document.querySelector('.article-toc');
if (toc) {
  const narrow = window.matchMedia('(max-width: 959.98px)');
  toc.open = !narrow.matches;
  narrow.addEventListener('change', event => { toc.open = !event.matches; });
  toc.querySelectorAll('a').forEach(anchor => anchor.addEventListener('click', () => {
    if (narrow.matches) toc.open = false;
  }));
}
