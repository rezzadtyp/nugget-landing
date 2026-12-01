import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import DownloadPage from './DownloadPage.tsx'

/**
 * Build-time only (see scripts/prerender.mjs): renders each page to HTML so search engines and link previews see the
 * real content instead of an empty <div id="root">. The browser then renders the app fresh on top of it.
 */
export function render(page: 'main' | 'download'): string {
  const Page = page === 'main' ? App : DownloadPage
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}
