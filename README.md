# Limboy's Reading List

Essays worth reading slowly, on how to think, work, and live, with the English original and a
Chinese translation side by side.

**Read it at [read.limboy.me](https://read.limboy.me).** It's free, with no account or ads.

![An essay with the English original on the left and the Chinese translation on the right](docs/images/bilingual.png)

## Why you might care

- **Someone chose every piece.** There are more than 350, from over 80 sites: Paul Graham, Henrik
  Karlsson, Robin Sloan, Wait But Why, The Atlantic, and many smaller blogs you may not have
  found yet. No feed or algorithm decides what you see.
- **You can read across languages.** Nearly every piece comes in both English and Chinese, lined
  up paragraph by paragraph. Read in the language you prefer and glance across when a sentence is
  hard, or use it to learn. You can also show just one language.
- **Nothing competes with the text.** There are no popups, subscribe boxes, or related posts.
  Articles that came from the web link back to the original.
- **Interactive articles still work.** Bartosz Ciechanowski's
  [Mechanical Watch](https://read.limboy.me/mechanical-watch),
  [Moon](https://read.limboy.me/moon), and [Airfoil](https://read.limboy.me/airfoil) keep their
  demos, now with Chinese text alongside.

![A mechanical watch taken apart with a slider, between the English and Chinese text](docs/images/demo.png)

The translations and summaries are made by AI, so check the original before quoting one.

## The list

Everything is on one page. Sort it by when a piece was published or added, or click a source to see
only its articles.

![The reading list, with a title, source, published date, and added date for each article](docs/images/list.png)

## On the Mac

There is also a native app for Apple Silicon, with the articles stored inside it. It adds search,
and it can read an article aloud in English or Chinese, marking the paragraph as it goes. There is
no download yet, so you [build it yourself](desktop/README.md).

![The Mac app, with the list of articles in the sidebar and a bilingual article beside it](docs/images/mac-app.png)

## Run it yourself

You need Node 24.

```sh
npm install
npm run dev      # http://localhost:8077
npm run build    # static site in dist/
npm test
```

It is an [Astro](https://astro.build) site with no database. Each article is a folder in
`content/`, usually with `en.md`, `zh.md`, and a `content.json` for its title, summary, dates, and
source.

- [Import and translate articles](docs/importing.md)
- [Build and work on the Mac app](desktop/README.md)

## Credits

The articles belong to their authors. If you like one, visit the original site and support the
person who wrote it.
