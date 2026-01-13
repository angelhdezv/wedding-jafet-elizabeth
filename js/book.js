import { state } from './state.js';

export function initBook(container, pages) {
  state.pages = pages;
  state.totalPages = pages.length;

  pages.forEach((page, index) => {
    page.el.style.zIndex = pages.length - index;
    container.appendChild(page.el);
  });
}

export function nextPage() {
  if (state.currentPage >= state.totalPages - 1) return;
  state.pages[state.currentPage].flip();
  state.currentPage++;
}

export function prevPage() {
  if (state.currentPage <= 0) return;
  state.currentPage--;
  state.pages[state.currentPage].unflip();
}

export function createPage({ id, content }) {
  const el = document.createElement('section');
  el.className = 'page';
  el.dataset.page = id;

  el.innerHTML = content;

  return {
    el,
    flip() {
      el.classList.add('flipped');
    },
    unflip() {
      el.classList.remove('flipped');
    }
  };
}