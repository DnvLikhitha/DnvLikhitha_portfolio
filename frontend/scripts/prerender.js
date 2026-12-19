import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { renderToString } from 'react-dom/server'
import { createElement } from 'react'

// Keep one React tree for search engines, initial paint, and hydration.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
})
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const html = await readFile('dist/index.html', 'utf8')
  const content = renderToString(createElement(App))
  await writeFile('dist/index.html', html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'))
} finally {
  await vite.close()
}
