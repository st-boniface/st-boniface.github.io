# St. Boniface

The home page of the [St. Boniface](https://st-boniface.github.io/) apps: what they are, how they treat people, and the list of them.

`src/apps.ts` holds the list, `src/page.ts` the text, `src/axe.svg` the drawing and `public/` what is served as it is. The build turns them into one page without scripts and with its fonts included, so that opening it contacts no other site.

A new app needs an entry in `src/apps.ts`.

```sh
bun install
bun run build   # writes dist/
bun run verify  # type check, build and tests
```

The headings are set in [Grenze](https://github.com/Omnibus-Type/Grenze) and the text in [Alegreya Sans](https://github.com/huertatipografica/Alegreya-Sans), both under the SIL Open Font License.

## License

The code is under the [MIT license](LICENSE). The text of the page, the drawing of the axe (`src/axe.svg`), the logo (`public/icon.svg`) and the preview picture (`public/social.png`) are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use and change them as you like, and credit St. Boniface with a link to https://st-boniface.github.io/. The fonts keep their own license, named above.
