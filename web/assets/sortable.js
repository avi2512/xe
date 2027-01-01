export function makeSortableTable(table, tbody, rowsOf, opts = {}) {
  const headers = Array.from(table.querySelectorAll('thead th[data-sort]'));
  let key = opts.defaultKey || (headers[0] && headers[0].dataset.sort);
  let dir = opts.defaultDir || 'asc';

  const render = () => {
    headers.forEach(th => {
      const k = th.dataset.sort;
      if (k === key) th.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
      else th.removeAttribute('aria-sort');
      th.classList.toggle('sort-asc', k === key && dir === 'asc');
      th.classList.toggle('sort-desc', k === key && dir === 'desc');
    });
    tbody.innerHTML = '';
    for (const tr of rowsOf(key, dir)) tbody.appendChild(tr);
  };

  for (const th of headers) {
    th.classList.add('sortable');
    // Keep the same native control (and focus) across polling refreshes.
    if (!th.querySelector('button')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.append(...th.childNodes);
      th.appendChild(button);
    }
    // Keyboard activation bubbles to the same handler as a header click.
    th.onclick = () => {
      const k = th.dataset.sort;
      if (k === key) {
        dir = dir === 'asc' ? 'desc' : 'asc';
      } else {
        key = k;
        dir = 'asc';
      }
      render();
    };
  }
  render();
}
