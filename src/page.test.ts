import { expect, test } from 'bun:test';

import { groups } from './apps';
import { page } from './page';

const html = page('<svg></svg>');

test('links every app once, below its own folder', () => {
  const slugs = groups.flatMap((group) => group.apps.map((app) => app.slug));
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const slug of slugs) expect(html.split(`href="/${slug}/"`)).toHaveLength(2);
});

test('loads nothing from other sites', () => {
  const loaded = [...html.matchAll(/<(?:link|script|img)[^>]+(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  expect(loaded.length).toBeGreaterThan(0);
  for (const url of loaded) expect(url).toStartWith('/');
});
