import { createPage } from '../book.js';

export function EventPage() {
  return createPage({
    id: 'event',
    content: `
      <h2>La boda</h2>
      <p>Próximamente</p>
    `
  });
}