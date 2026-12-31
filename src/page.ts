import { groups, type App, type Group } from './apps';

const siteUrl = 'https://st-boniface.github.io/';
const title = 'St. Boniface: useful apps, and nothing else';
const description =
  'Small, free apps for the household, for yourself, and for faith and the arts. No ads, no accounts, no tricks.';
const leftOut = ['Ads', 'Accounts', 'Streaks', 'Tracking', 'Paywalls', 'Pop-ups'];

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

function appRow({ slug, name, description }: App): string {
  return `<li><a href="/${slug}/"><strong>${escapeHtml(name)}</strong> <span>${escapeHtml(description)}</span></a></li>`;
}

function appGroup({ title, apps }: Group): string {
  return `<section>
          <h3>${escapeHtml(title)}</h3>
          <ul>
            ${apps.map(appRow).join('\n            ')}
          </ul>
        </section>`;
}

export function page(axe: string): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="icon" href="/icon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/styles.css" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${siteUrl}" />
    <meta property="og:image" content="${siteUrl}social.png" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <header class="hero">
      <div class="pitch">
        <p class="name">St. Boniface</p>
        <h1>Useful apps. We cut the rest.</h1>
        <p class="lede">Small, free apps for the household, for yourself, and for faith and the arts. Open one and use it.</p>
        <a class="to-apps" href="#apps">See the apps</a>
      </div>
      <div class="scene">
        ${axe.trim()}
        <ul class="chips" aria-label="What we left out">
          ${leftOut.map((word) => `<li>${word}</li>`).join('\n          ')}
        </ul>
      </div>
    </header>

    <main>
      <section class="apps" id="apps" aria-labelledby="apps-title">
        <h2 id="apps-title">The apps</h2>
        <div class="groups">
        ${groups.map(appGroup).join('\n        ')}
        </div>
      </section>

      <section class="promises" aria-labelledby="promises-title">
        <h2 id="promises-title">How we treat you</h2>
        <dl>
          <div>
            <dt>Your attention is not for sale.</dt>
            <dd>There are no ads and no trackers in the apps.</dd>
          </div>
          <div>
            <dt>Your time is yours.</dt>
            <dd>An app does its job and lets you go. Nothing begs you to come back, and nothing counts the days you were away.</dd>
          </div>
          <div>
            <dt>You are not a wallet.</dt>
            <dd>The apps are free. No trial that turns into a subscription, no feature shown only to be locked.</dd>
          </div>
          <div>
            <dt>What you write stays with you.</dt>
            <dd>It is saved in your browser, not on a server of ours. Two apps look things up online when you ask them to: Books at Open Library, and Church Documents at Wikisource.</dd>
          </div>
        </dl>
      </section>

      <section class="story" aria-labelledby="story-title">
        <h2 id="story-title">Why Boniface?</h2>
        <p>Around the year 723, at Geismar in Hesse, the missionary Boniface took an axe to the great oak of Donar. His biographer adds what he did next: he built a chapel from the wood.</p>
        <p>We like both halves. Clear away what stands in the way, then make something good from what is left.</p>
      </section>
    </main>

    <footer>
      <p>Every app is open to read and improve <a href="https://github.com/st-boniface">on GitHub</a>. Something not working? <a href="https://github.com/st-boniface/st-boniface.github.io/issues">Tell us</a>.</p>
    </footer>
  </body>
</html>
`;
}
