import { initBook, nextPage, prevPage } from './book.js';
import { CoverPage } from './pages/cover.js';
import { EventPage } from './pages/event.js';

const bookEl = document.getElementById('book');

const pages = [
  CoverPage(),
  EventPage()
];

initBook(bookEl, pages);

document.querySelector('[data-action="next"]').onclick = nextPage;
document.querySelector('[data-action="prev"]').onclick = prevPage;