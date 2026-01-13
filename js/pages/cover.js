import { createPage } from '../book.js';

export function CoverPage() {
  return createPage({
    id: 'cover',
    content: `
      <h1>Jafet & Elizabeth</h1>
      <p>Nos casamos</p>
    `
  });
}
