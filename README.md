# nexq docs

Live at [docs.nexq.pro](https://docs.nexq.pro/#/getting-started). Pages are markdown in `content/`.

| Path | What it is |
| --- | --- |
| `content/` | The 25 doc pages, markdown, from the live docs |
| `public/images/` | Screenshots those pages embed |
| `src/main.js` | Local reader for the markdown |
| `src/nav.js` | Sidebar, same grouping as the live docs |
| `src/styles.css` | Reader styles |
| `index.html` | Reader shell |

```bash
npm install
npm run dev
```

Opens at http://localhost:5175. The first page is the Welcome doc: `#/getting-started`.
